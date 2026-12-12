import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "fintech-banking",
  "domain": "payments-settlement-and-compliance",
  "idPrefix": "fin.m.pay",
  "questions": ([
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
      "options": ["A card network", "An RTGS system", "An ACH batch", "The SWIFT network"],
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
      "options": ["Internally, as an on-us transfer", "Only via SWIFT, like any transfer", "Only via an ACH batch overnight", "Only by issuing a paper cheque"],
      "correct": 0,
      "explanation": "On-us."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "On-us and off-us",
      "question": "Why do on-us transfers often settle faster than off-us ones?",
      "options": ["No interbank clearing or settlement needed", "They're illegal at any other bank, by law", "They skip posting to the ledger entirely", "They're paid out in cash at the branch"],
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
      "options": ["It needs much less liquidity overall", "It's slower, so mistakes are caught", "It avoids the need for any reserves", "Each payment is final at once, cutting risk"],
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
      "options": ["Monday (the next business day)", "Friday, straight away", "Saturday, in a weekend batch", "Never — it's rejected"],
      "correct": 0,
      "explanation": "Cut-off."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Cut-off times and business days",
      "question": "A payroll file is due to arrive on Christmas Day. What should the product handle?",
      "options": ["Nothing — the payroll file runs as usual", "Rejecting the payroll file permanently", "Paying every employee twice to be safe", "Next-business-day processing, plus a warning"],
      "correct": 3,
      "explanation": "Holidays."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Cut-off times and business days",
      "question": "An app always shows 'arrives today' for ACH payments made at 11 pm. What's wrong?",
      "options": ["Nothing — ACH always arrives that day", "It ignores cut-off times and business days", "ACH is always instant, so it's correct", "The amount shown on the screen is wrong"],
      "correct": 1,
      "explanation": "Expectations."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Practical: choose the right rail",
      "question": "A gym wants to collect $40 every month from members. Which approach fits?",
      "options": ["A wire transfer sent each month", "A recurring pull, e.g. a direct debit", "An RTGS payment each month", "Cash paid at the front desk only"],
      "correct": 1,
      "explanation": "Recurring."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Practical: choose the right rail",
      "question": "Which factor would push you towards RTGS over ACH?",
      "options": ["A high-value payment needing instant finality", "Low cost for very small payments", "Batch efficiency for payroll files", "Processing at weekends and holidays"],
      "correct": 0,
      "explanation": "Finality."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Practical: choose the right rail",
      "question": "Which factor would push you towards ACH over instant payments?",
      "options": ["Settlement within seconds of sending", "Availability 24 hours a day, 7 days a week", "Immediate finality for every payment", "Low cost for big, non-urgent volumes"],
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
      "options": ["It's charged anyway, indefinitely", "The hold doubles over time", "It's sent to the card network", "The hold expires and is released"],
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
      "options": ["A tip the customer left at the till", "Sales tax, and nothing else at all", "Interchange plus acquirer/processor fees", "An FX spread applied to the card"],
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
      "options": ["Online payments are processed more slowly", "Chip terminals cost merchants more", "Stolen details work without the physical card", "There's no real reason for the difference"],
      "correct": 2,
      "explanation": "CNP risk."
    },
    {
      "topic": "card-payment-processing",
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "A phone wallet stores a token instead of the card number. A hacker steals the wallet data. What's the impact?",
      "options": ["Total exposure of the real card number", "The bank is closed by the regulator", "Limited — tokens aren't the real card number", "Interest on the card account doubles"],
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
      "options": ["SWIFT lost the money in transit", "The SWIFT message was fake", "SWIFT carries messages; correspondent settlement may still run", "SWIFT always settles instantly, so funds should be there"],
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
      "options": ["A credit union that both banks belong to", "Correspondent or intermediary banks", "A card network that both banks use", "Cash couriers sent between the banks"],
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
      "options": ["SWIFT keeps 3.5% of every payment", "Interest was posted on the amount", "A chargeback reduced the amount", "Fees along the chain (and any FX cost)"],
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
      "options": ["Nowhere — it's genuinely free", "In SWIFT's network fees", "In interest on the balance", "In the exchange spread"],
      "correct": 3,
      "explanation": "Hidden cost."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "FX, spreads and fees",
      "question": "Which bank can charge fees on a cross-border payment?",
      "options": ["Only the sending bank, at the start", "Only SWIFT, as a network fee", "Sending, intermediary and receiving banks", "No bank — fees are banned"],
      "correct": 2,
      "explanation": "Fees."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Compliance, tracking and investigations",
      "question": "A payment to a name similar to a sanctioned person is paused. Why?",
      "options": ["The FX rate changed during processing", "SWIFT is closed for the day", "Interest is due on the amount", "Sanctions screening flagged a possible match"],
      "correct": 3,
      "explanation": "Screening."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Compliance, tracking and investigations",
      "question": "A payment has gone missing between banks. What process finds where it stopped?",
      "options": ["Deleting the payment and starting over", "Sending it again without checking", "A payment investigation, tracing the chain", "Ignoring it until the customer complains"],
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
      "options": ["Monday, at authorization", "Tuesday, at clearing", "Never — card sales aren't settled", "Wednesday, at settlement"],
      "correct": 3,
      "explanation": "Settlement."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Authorization, clearing and settlement",
      "question": "A clearing house nets out all banks' card obligations for the day. What will it arrange next?",
      "options": ["Authorization of new transactions", "Tokenization of the card numbers", "Onboarding of new customers", "Settlement of the net amounts"],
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
      "options": ["Intraday settlement cycles", "End-of-day settlement only", "Netting that never settles", "No settlement at all"],
      "correct": 0,
      "explanation": "Intraday."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "What reconciliation compares",
      "question": "The processor's report says 12,401 transactions; the ledger shows 12,399. What does reconciliation do next?",
      "options": ["Ignore the gap as rounding", "Find the 2 missing items and investigate", "Delete 2 processor records to match", "Add 2 fake entries to the ledger"],
      "correct": 1,
      "explanation": "Missing items."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "What reconciliation compares",
      "question": "A ledger entry and processor record match on ID and amount but not date. What should you check?",
      "options": ["Nothing — matching ID is enough", "Delete one of the two records", "Whether it's a timing difference over a cut-off", "Double the amount on the ledger entry"],
      "correct": 2,
      "explanation": "Timing."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "What reconciliation compares",
      "question": "Which four fields should matched records agree on?",
      "options": ["Colour, font, size and logo", "Name, age, address and phone", "Only the amount of each record", "ID, amount, date and status"],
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
      "options": ["Nothing — that's normal practice", "It's best practice to keep them", "They earn interest while they wait", "Items aren't being resolved and cleared"],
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
      "options": ["Unmatched (an amount mismatch)", "A duplicate transaction", "A missing transaction", "A timing difference"],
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
      "options": ["Missing transaction", "Duplicate transaction", "Timing difference", "Unmatched amount"],
      "correct": 0,
      "explanation": "Missing."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Exception resolution",
      "question": "A reconciliation exception is found. What's the correct order of steps?",
      "options": ["Document, delete, then ignore", "Correct at random, then identify", "Identify, investigate, correct, document", "Ignore it, then document it later"],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Exception resolution",
      "question": "You find the ledger double-posted a deposit. How do you fix it?",
      "options": ["Delete the duplicate row from the ledger", "Ignore it, since the total is close", "Post a reversing entry and document it", "Change the processor file to match"],
      "correct": 2,
      "explanation": "Correction."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Exception resolution",
      "question": "Why not simply adjust the totals so the reports match?",
      "options": ["It's best practice for small gaps in totals", "It hides the real error and the audit trail", "It's faster and perfectly acceptable to do", "Regulators require the totals to match"],
      "correct": 1,
      "explanation": "No plugs."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Practical: reconcile three reports",
      "question": "In the three-report practical, the ledger and settlement report agree but the processor report is missing an item. Which record is likely wrong?",
      "options": ["The ledger, which recorded too much", "The processor report (missing item)", "The settlement report, which is late", "None of them — it's a timing gap"],
      "correct": 1,
      "explanation": "Find the odd one."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Practical: reconcile three reports",
      "question": "What should each resolved discrepancy in the practical produce?",
      "options": ["A deleted record for the mismatch", "A new customer account", "Nothing at all", "Correcting entries and an explanation"],
      "correct": 3,
      "explanation": "Output."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Why should you know this?",
      "question": "Your ledger says a payment settled, but the processor doesn't have it. What kind of task is this?",
      "options": ["A marketing task for the team", "A reconciliation exception to investigate", "A login problem for the customer", "A UI bug, and nothing more"],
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
      "options": ["Check whether the first transfer went through", "Send a second transfer straight away", "Close the customer's account to be safe", "Charge a fee for the retry"],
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
      "options": ["Timeouts always mean the request failed", "The other side may have done it; the reply was lost", "Timeouts always mean the request succeeded", "Timeouts never happen in banking systems"],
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
      "options": ["Stuck, and needing investigation", "Normal for same-day transfers", "Completed, since it's been days", "Declined by the receiving bank"],
      "correct": 0,
      "explanation": "Stuck."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Failed, declined, pending and stuck",
      "question": "A transfer to an account number with the wrong length is refused. What status?",
      "options": ["Declined for insufficient funds", "Pending further checks", "Completed with a warning", "Rejected / failed (bad details)"],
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
      "options": ["Delete the original row and repost it", "With correcting entries (reverse and repost)", "Edit the customer's name on the record", "Ignore it until the next audit"],
      "correct": 1,
      "explanation": "Correction."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Refunds, reversals and compensating transactions",
      "question": "A saga's credit step fails after its debit step succeeded. What runs?",
      "options": ["Nothing — the debit simply stays", "A second debit to balance it", "A compensating transaction undoing the debit", "A chargeback raised on the payer's card"],
      "correct": 2,
      "explanation": "Compensation."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Refunds, reversals and compensating transactions",
      "question": "Why are financial mistakes never fixed by editing the original record?",
      "options": ["Editing is slower than adding entries", "Databases can't edit stored records", "The audit trail must show what happened", "It's allowed, if a manager approves"],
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
      "options": ["An exception queue for operations", "A random customer's account", "The trash, after a few days", "The bank's fee income account"],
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
      "options": ["Nothing until it's fully resolved", "An accurate, honest status and next steps", "That it's completed, to reassure them", "That it failed, even if you don't know"],
      "correct": 1,
      "explanation": "Communication."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Practical: the missing transfer",
      "question": "The ledger shows the debit, and the payment rail shows the receiving bank accepted it. What's the next step?",
      "options": ["Reverse it immediately to the customer", "Debit the customer again to retry", "Close the case as completed", "Trace it with the receiving bank"],
      "correct": 3,
      "explanation": "Trace."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Practical: the missing transfer",
      "question": "The rail shows the payment was returned to your bank. What should happen?",
      "options": ["Credit the funds back and explain why", "Keep the money until they ask", "Send it again without telling them", "Ignore it until the customer calls"],
      "correct": 0,
      "explanation": "Return."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Practical: the missing transfer",
      "question": "The rail shows the payment is still processing within its normal timeframe. What's the right action?",
      "options": ["Refund it and resend the payment", "Wait, keeping the customer informed", "Close the customer's account", "Debit the customer again"],
      "correct": 1,
      "explanation": "Wait."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Why should you know this?",
      "question": "An API timed out after debiting an account. What protects the customer from a double debit?",
      "options": ["Retrying faster than the first call", "Hiding the error from the customer", "Checking the real status first (idempotency)", "Raising the customer's limits"],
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
      "options": ["An account takeover by a hacker", "Identity fraud at onboarding", "Internal fraud by a staff member", "Authorized push payment scam"],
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
      "options": ["None — ministers are treated normally", "Enhanced due diligence as a PEP", "Automatic approval for officials", "A credit card offer for the minister"],
      "correct": 1,
      "explanation": "PEP."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "A payment's beneficiary appears on a government sanctions list. What should happen?",
      "options": ["Send it anyway, as the customer asked", "Refund the fee and then send it", "Block or hold it, then follow procedures", "Ignore it until the next audit"],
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
      "options": ["Normal saving behaviour for a customer", "Possible structuring below limits", "Interest posting on the account balance", "A chargeback on each of the deposits"],
      "correct": 1,
      "explanation": "Structuring."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Monitoring and reporting",
      "question": "After review, staff believe the activity may be money laundering. What do they file?",
      "options": ["A chargeback on the account", "A refund to the customer", "A new loan for the customer", "A suspicious activity report"],
      "correct": 3,
      "explanation": "SAR."
    },

    // 2026-12-12: replacement set.
    {"topic":"payment-systems-and-payment-rails","section":"Gross versus net settlement","question":"The clearing house nets these payments at the end of the period. What does each bank settle?","options":["A pays $100, B pays $200, C receives $300","A pays $200, B pays $100, C receives $300","A receives $100, B pays $400, C receives $300","A pays $600, B pays $700, C pays $200"],"correct":0,"explanation":"A sends 600 and receives 500 (pays 100), B sends 700 and receives 500 (pays 200), C sends 200 and receives 500 (receives 300). Net settlement settles only the difference.","code":"Settlement period 09:00-16:00, three member banks\n  No  Payer    Payee    Amount\n  1   Bank A   Bank B   $500\n  2   Bank B   Bank A   $300\n  3   Bank B   Bank C   $400\n  4   Bank C   Bank A   $200\n  5   Bank A   Bank C   $100\n\nSettlement method : multilateral net\nTotal sent        : $1,500"},
    {"topic":"payment-systems-and-payment-rails","section":"Gross versus net settlement","question":"Using the same five payments, how does the money that must actually move compare between the two methods?","options":["Option 1 moves $1,500; option 2 moves only $300 but later","Option 1 moves $300; option 2 moves $1,500 but earlier","Both move $1,500; option 2 just groups the payments","Option 1 moves $1,500; option 2 moves $600 at once"],"correct":0,"explanation":"Gross settlement moves every payment in full (1,500). Net settlement moves only the differences (A 100 + B 200 paid to C 300), needing less liquidity but settling later.","code":"Settlement period 09:00-16:00, three member banks\n  No  Payer    Payee    Amount\n  1   Bank A   Bank B   $500\n  2   Bank B   Bank A   $300\n  3   Bank B   Bank C   $400\n  4   Bank C   Bank A   $200\n  5   Bank A   Bank C   $100\n\nOption 1: settle every payment individually and in full\nOption 2: settle each bank's net difference at 16:00"},
    {"topic":"payment-systems-and-payment-rails","section":"Cut-off times and business days","question":"On which day will the rail process this payment?","options":["Fri 23rd, because it was submitted that day","Mon 26th, the first weekday after the cut-off","Wed 28th, the first business day after the cut-off","Sat 24th, in the next batch window after 16:00"],"correct":2,"explanation":"Submitted after the 16:00 cut-off, so it moves to the next business day. Weekends and the two public holidays are not business days, so that is Wednesday 28th.","code":"Rail calendar\n  Processing hours : Mon-Fri, cut-off 16:00\n  Public holidays  : Mon 26th, Tue 27th\n\nPayment P-7781\n  Submitted : Fri 23rd, 16:20\n  Amount    : $4,200\n  Rail      : domestic batch transfer\n\nDays after Fri 23rd: Sat 24, Sun 25, Mon 26, Tue 27, Wed 28"},
    {"topic":"payment-systems-and-payment-rails","section":"Cut-off times and business days","question":"The product shows this delivery estimate. What is wrong with it?","options":["Nothing; the payment was submitted on a weekday","It should say Monday, the next weekday after Friday","It should say Saturday, as the batch runs overnight","It should say Tuesday, the next business day after cut-off"],"correct":3,"explanation":"After the cut-off the payment moves to the next business day; Saturday, Sunday and the Monday holiday don't count, so a realistic estimate is Tuesday.","code":"Checkout screen - bank transfer\n  Today          : Friday\n  Time now       : 17:45\n  Rail cut-off   : 17:00, business days only\n  Next public holiday : Monday\n  -----------------------------------\n  Amount         : $950.00\n  Estimated arrival shown: \"Today\"\n\nCustomer complaint (Mon 09:00): \"You said Friday!\""},
    {"topic":"payment-systems-and-payment-rails","section":"Batch versus real-time, push versus pull","question":"Which of these payments are pull payments?","options":["Items 1 and 3","Items 2 and 5","Items 1, 3 and 4","Items 2, 4 and 5"],"correct":0,"explanation":"A pull payment is initiated by the payee with the payer's authority, like a direct debit or ACH debit (items 1 and 3). Rent, salary and the gift are initiated by the payer, so they are push payments.","code":"Account 55120 - upcoming activity\n  1  Gym membership    $45   collected by the gym under a mandate\n  2  Rent              $900  customer sends it from the app\n  3  Electricity bill  $110  utility takes it via an ACH debit\n  4  Salary            $2,600 employer sends it to the account\n  5  Gift to brother   $50   customer sends an instant payment\n\nLegend: amounts are debits except item 4"},
    {"topic":"payment-systems-and-payment-rails","section":"Batch versus real-time, push versus pull","question":"This batch rail runs at fixed times. In which run is payment X3 processed?","options":["The 14:00 run, as it arrived in the 14:00 hour","The 18:00 run, the first run after it arrived","It is processed at 14:03, as soon as it arrives","The 10:00 run on the next business day"],"correct":1,"explanation":"Batch processing collects payments and processes them together at set times. X3 arrived just after the 14:00 run started, so it waits for 18:00; only real-time processing handles each payment on arrival.","code":"Batch schedule (same day): 10:00, 14:00, 18:00\nA run takes every payment received before it starts.\n\nPayment   Received   Amount\nX1        09:12      $80\nX2        13:59      $1,250\nX3        14:03      $310\nX4        17:40      $45\n\nQuestion: which run picks up X3?"},
    {"topic":"payment-systems-and-payment-rails","section":"On-us and off-us","question":"Island Bank's transfers today are below. Which statement is correct?","options":["$2,190 must travel over a rail and be cleared between banks","$1,875 must travel over a rail; $2,190 is processed internally","All $4,065 is cleared between banks because it is outgoing","Only T4 is off-us, because Harbour Bank is a partner"],"correct":1,"explanation":"T1, T3 and T5 are on-us (same bank, $2,190) and handled internally. T2, T4 and T6 are off-us ($1,875) and must be cleared and settled over a rail.","code":"Island Bank - customer transfers, today\n  Txn   Payee's bank     Amount\n  T1    Island Bank      $250\n  T2    Harbour Bank     $600\n  T3    Island Bank      $1,900\n  T4    Coral Bank       $75\n  T5    Island Bank      $40\n  T6    Harbour Bank     $1,200\nAll payers hold accounts at Island Bank."},
    {"topic":"payment-systems-and-payment-rails","section":"The main payment rails","question":"Which rail does this description in an integration spec match?","options":["RTGS, real-time gross settlement","ACH, the automated clearing house","A card network such as Visa","A mobile or digital wallet"],"correct":0,"explanation":"RTGS settles high-value payments individually and immediately in central bank money, with finality. ACH batches lower-value payments and usually settles net.","code":"Rail profile (from integration spec)\n  Typical value      : high\n  Processing         : each payment individually\n  Settlement asset   : central bank money\n  Settlement timing  : immediately on processing\n  Finality           : yes, once settled\n  Netting            : none\n  Typical use        : large same-day obligations\nFill in: Rail name = ?"},
    {"topic":"payment-systems-and-payment-rails","section":"The main payment rails","question":"A wallet app logs these three top-ups. Which rail carries top-up W2?","options":["ACH, since a debit card spends from a bank account","RTGS, since wallet payments must settle at once","The card network, routing it from acquirer to issuer","None; W2 is handled inside the wallet's balance"],"correct":2,"explanation":"Wallets initiate payments over cards, bank transfers or their own balances. A top-up funded by a card goes over the card network, which routes it between acquirer and issuer.","code":"Wallet app - funding log\n  ID   Funding source            Amount\n  W1   Linked bank account       $200\n  W2   Saved Visa debit card     $60\n  W3   Wallet's own balance      $15\n\nNote: the wallet initiates each payment; the\nunderlying rail depends on the funding source."},
    {"topic":"payment-systems-and-payment-rails","section":"Practical: choose the right rail","question":"A rail plan for five scenarios is below. Which row is the poor choice?","options":["Row 1, because payroll needs gross settlement","Row 4, because memberships must be push payments","Row 2, because it needs same-day finality","Row 5, because wires are domestic only"],"correct":2,"explanation":"A large, urgent property payment needs same-day finality, so RTGS or a wire fits. ACH is a cheaper batch rail that usually settles net and later.","code":"Rail plan - Q3 product review\n  Scenario                          Chosen rail\n  1 Monthly payroll, 800 staff      ACH batch credit\n  2 Urgent same-day property buy    ACH batch credit\n  3 Split a dinner bill, Sat night  Instant payment\n  4 Monthly gym membership          ACH debit (pull)\n  5 Pay an overseas supplier        International wire\n\nCriteria: speed, cost, value limits, settlement, availability"},
    {"topic":"payment-systems-and-payment-rails","section":"Practical: choose the right rail","question":"Comparing rails for a feature, the team wrote this table. Which cell is wrong?","options":["RTGS settlement should be net, not gross","Instant availability should be set hours only","Wire speed should be batch, not individual","ACH settlement should be net, not gross"],"correct":3,"explanation":"ACH processes lower-value payments in batches and usually settles net. RTGS settles each payment gross, and wires are typically processed individually.","code":"Rail comparison draft\n  Rail       Speed          Cost   Settlement   Availability\n  ACH        slower, batch  low    gross        set hours\n  RTGS       immediate      high   gross        set hours\n  Instant    seconds        low    real time    24/7 where supported\n  Wire       individual     high   individual   set hours\n\nReviewer: \"One settlement cell contradicts the lesson.\""},
    {"topic":"payment-systems-and-payment-rails","section":"Why should you know this?","question":"A P2P app design review records this decision. What is the main problem?","options":["ACH can't carry payments below $100","Batch timing can't meet \"money in seconds, any time\"","ACH settles gross, so liquidity costs are too high","ACH is a pull rail, so users can't send money"],"correct":1,"explanation":"Choosing the wrong rail makes a product slow. Users expect seconds, around the clock, which is what instant payment systems offer; a batch rail only processes at set times on business days.","code":"Design review - \"SplitIt\" P2P app\n  Typical payment     : $8 to $60\n  Users expect        : money in seconds, any time, weekends too\n  Volume              : 40,000 payments a day\n  Decision            : send each payment via the ACH batch rail\n  Reason given        : \"cheapest per payment\"\n  Next ACH window     : next business day, 10:00\n  Open question       : user experience on Sunday night?"},
    {"topic":"payment-systems-and-payment-rails","section":"Gross versus net settlement","question":"A member bank fails in the middle of this settlement day. Which risk does the log show?","options":["Net settlement risk: obligations built up before settling","Gross settlement risk: each payment was final at once","Liquidity risk for D only; A-C already have their money","None; netting means D owed nothing at 16:00"],"correct":0,"explanation":"Net settlement settles later, so obligations build up during the day and there's more risk in between. Under gross settlement each payment would have been final on its own.","code":"Net settlement day - clearing house log\n  09:00  payments accepted from Banks A, B, C, D\n  12:30  running net: Bank D owes $4.1m to the others\n  13:10  Bank D declared insolvent\n  16:00  scheduled net settlement run\n  16:05  Bank D settlement leg: FAILED (no funds)\n  16:06  Banks A-C: expected credits from D missing\n  Settlement method: multilateral net, once a day"},
    {"topic":"payment-systems-and-payment-rails","section":"On-us and off-us","question":"Why did T2 complete at once while T7 is still \"in clearing\"?","options":["T7 is larger, so it needs extra approval first","T2 is on-us; T7 is off-us and must clear between banks","T7 is a pull payment, which always settles later","T2 used RTGS while T7 was sent to the ACH batch"],"correct":1,"explanation":"Both accounts in T2 are at the same bank, so it is processed internally. T7 goes to another bank, so it must travel over a rail and be cleared and settled between institutions.","code":"Bank of Kingston - transfer status 11:42\n  T2  payer acct BOK-1102  payee acct BOK-8890  $3,000  COMPLETED 11:40\n  T7  payer acct BOK-1102  payee acct NCB-4471  $3,000  IN CLEARING\n\nSame payer, same amount, both submitted at 11:40.\nPayee bank codes: BOK = Bank of Kingston, NCB = another bank\nPayer's bank: Bank of Kingston\nNeither payment has failed or been held."},
    {"topic":"payment-systems-and-payment-rails","section":"Gross versus net settlement","question":"Which statement about gross and net settlement is false?","options":["Net settlement needs more liquidity because it settles later","Gross settlement makes each payment final on its own","Net settlement offsets obligations and settles differences","Gross settlement needs more liquidity than net settlement"],"correct":0,"explanation":"Net settlement needs less liquidity, not more: only the difference moves. The trade-off is that it settles later, so there's more risk in between."},
    {"topic":"payment-systems-and-payment-rails","section":"Batch versus real-time, push versus pull","question":"A customer disputes who started a monthly payment. Which fact proves it was a pull payment?","options":["The payment was processed in the overnight batch run","The money left the account on the same day each month","The payment was settled net with other payments that day","The payee initiated it using the payer's signed mandate"],"correct":3,"explanation":"Push or pull depends on who initiates: a pull payment is initiated by the payee with the payer's authority. Batch timing or net settlement say nothing about who started it."},
    {"topic":"payment-systems-and-payment-rails","section":"The main payment rails","question":"A business pays 4,000 suppliers about $300 each every month and wants the lowest cost. Why is RTGS a poor fit?","options":["RTGS can only carry international payments","RTGS settles each one individually in full, built for high value","RTGS batches payments, so it would be too slow","RTGS is a pull rail, so suppliers would have to collect"],"correct":1,"explanation":"RTGS is for high-value payments, settled individually and immediately in central bank money. Many lower-value payments fit ACH batch processing, which is cheaper."},
    {"topic":"payment-systems-and-payment-rails","section":"Cut-off times and business days","question":"The rail cut-off is 15:00 on business days and Thursday is a public holiday. Which submission is processed on Friday?","options":["Wednesday 15:30","Tuesday 16:30","Wednesday 09:00","Wednesday 14:45"],"correct":0,"explanation":"Wednesday 15:30 misses the cut-off, and Thursday is not a business day, so it waits for Friday. Tuesday 16:30 rolls to Wednesday, and the other two make Wednesday cut-off."},
    {"topic":"payment-systems-and-payment-rails","section":"Why should you know this?","question":"A team picks an instant payment system for monthly payroll to 2,000 staff, due Friday. What does the lesson suggest instead?","options":["RTGS, since payroll must have central bank finality","A card network, as staff mostly hold debit cards","A batch rail, as it pays many people cheaply by a date","A wire for each employee, for individual tracking"],"correct":2,"explanation":"The lesson's payroll use case picks a batch rail: many payments, a known deadline, lowest cost. Instant payments are for money that must arrive in seconds."},
    {"topic":"payment-systems-and-payment-rails","section":"Practical: choose the right rail","question":"A school collects fees from 600 parents each term. Which choice fits best?","options":["A push wire that each parent sends to the school","An RTGS payment from each parent on the due date","A card network refund flow run in reverse each term","A pull payment such as a direct debit collected each term"],"correct":3,"explanation":"Regular collections initiated by the payee with the payer's authority are pull payments, like direct debits. That saves parents sending each payment and fits batch processing."},
    {"topic":"payment-systems-and-payment-rails","section":"Gross versus net settlement","question":"Why might a central bank require high-value payments to use gross rather than net settlement?","options":["Gross settlement needs less liquidity for the banks","Each payment is final on its own, so no build-up of risk","Gross settlement lets banks offset what they owe","Gross settlement only runs once a day, which is simpler"],"correct":1,"explanation":"Gross settlement is safer because each payment is final on its own. The cost is more liquidity, since every payment is settled individually and in full."},
    {"topic":"card-payment-processing","section":"Fees and interchange","question":"Read this merchant statement line. Who receives the $3.60 line, and what is the payout?","options":["The issuer receives it; payout is $195.30","The card network keeps it; payout is $195.30","The acquirer keeps it; payout is $196.40","The issuer receives it; payout is $199.70"],"correct":0,"explanation":"Interchange is paid by the acquirer to the issuer and set by the network. 200.00 - 3.60 - 0.80 - 0.30 = 195.30, which is why merchants receive less than the sale.","code":"Merchant statement - sale #88310\n  Card sale (captured)                    200.00\n  Interchange 1.8% (set by the network,\n    passed through by the acquirer)        -3.60\n  Acquirer service fee 0.4%                -0.80\n  Processor fee (fixed)                    -0.30\n  --------------------------------------------\n  Net payout to merchant                    ?"},
    {"topic":"card-payment-processing","section":"Authorization, capture, clearing and settlement","question":"What is the cardholder's available balance right after step 3?","options":["$500.00, because nothing has settled yet","$240.00, because the final bill is $260.00","$200.00, because the $300.00 is held","$300.00, because the hold is paid to the hotel"],"correct":2,"explanation":"Authorization approves and places a hold, so $300 is reserved and $200 stays available. The money doesn't reach the hotel until clearing and settlement, and capture comes later.","code":"Debit card, linked account\n  Balance before           : $500.00\n  Available before         : $500.00\n\n  1  Hotel requests authorization for $300.00\n  2  Issuer checks card, funds and risk\n  3  Issuer approves and places a hold\n  4  (checkout, 3 days later) hotel captures $260.00\n  5  Clearing and settlement follow\n\nAvailable after step 3 = ?"},
    {"topic":"card-payment-processing","section":"Authorization, capture, clearing and settlement","question":"Support asks why the merchant has no money yet. Based on this trace, what is the true state?","options":["Cleared, but settlement hasn't run yet","Authorized only; capture never happened","Settled; the acquirer is holding the funds","Declined; the hold will be released"],"correct":0,"explanation":"The capture was sent and clearing happened at 02:00, but settlement is scheduled for 15:00. Authorization never means the merchant has the money; it arrives after clearing and settlement.","code":"Order 7710 - payment timeline\n  Mon 10:02  AUTH request  $120.00  -> issuer\n  Mon 10:02  AUTH response APPROVED, hold placed\n  Mon 18:00  CAPTURE sent for $120.00\n  Tue 02:00  CLEARING file exchanged via network\n  Tue 15:00  SETTLEMENT run (scheduled)\n  Tue 11:20  <- support ticket opened: \"where is my money?\"\n  Acquirer pays the merchant after settlement completes"},
    {"topic":"card-payment-processing","section":"The participants","question":"An engineer documented the flow below. Which line names the wrong participant?","options":["L2, because the acquirer receives details from checkout","L5, because networks only set rules and never route","L4, because the issuer approves, declines and holds","L7, because the network pays the merchant directly"],"correct":2,"explanation":"The issuer, the cardholder's bank, approves or declines and places the hold. The acquirer is the merchant's bank, which accepts card payments and pays the merchant.","code":"Card payment - who does what\n  L1  Cardholder taps phone at checkout\n  L2  Gateway passes card details securely to the processor\n  L3  Processor handles the technical processing\n  L4  Acquirer approves or declines and places a hold\n  L5  Card network routes the message to the issuer\n  L6  Issuer later bills the cardholder\n  L7  Acquirer pays the merchant after settlement"},
    {"topic":"card-payment-processing","section":"The participants","question":"For this payment, which bank is the acquirer and which is the issuer?","options":["Acquirer Blue Bank; issuer Harbor Merchant Services","Acquirer ClearProc; issuer Mastercard","Acquirer PayPort; issuer Blue Bank","Acquirer Harbor Merchant Services; issuer Blue Bank"],"correct":3,"explanation":"The acquirer is the merchant's bank (Harbor Merchant Services) and the issuer is the cardholder's bank (Blue Bank). The gateway, processor and network are separate roles.","code":"Transaction summary\n  Cardholder     : Ana Reid, card issued by Blue Bank\n  Merchant       : Coastline Books\n  Merchant's bank: Harbor Merchant Services\n  Gateway        : PayPort\n  Processor      : ClearProc\n  Network        : Mastercard\n  Amount         : $64.20"},
    {"topic":"card-payment-processing","section":"Refunds, disputes and chargebacks","question":"Which entry in this case history is a chargeback rather than a refund?","options":["E1","E2","E3","E5"],"correct":2,"explanation":"A refund is initiated by the merchant (E1, E5). A dispute is raised with the issuer (E2); when upheld, the issuer reverses the payment through the network as a chargeback (E3), and the merchant can respond (E4).","code":"Card ****4471 - case history\n  E1  Merchant sends $30.00 back: \"item out of stock\"\n  E2  Cardholder calls issuer: \"never received order 552\"\n  E3  Issuer upholds the dispute, reverses $85.00 via network\n  E4  Merchant uploads delivery proof under network rules\n  E5  Merchant returns $12.00 for a late delivery\n\nWhich entry is the chargeback?"},
    {"topic":"card-payment-processing","section":"Refunds, disputes and chargebacks","question":"The merchant receives this notice. What is its correct next move?","options":["Issue a $410 refund now to close the case","Submit the signed delivery proof as evidence","Ask the cardholder to contact the acquirer","Do nothing; chargebacks are final once raised"],"correct":1,"explanation":"After a chargeback the merchant can respond with evidence under the network's rules. A refund on top would pay the cardholder twice.","code":"Chargeback notice CB-20931\n  Original sale   : $410.00, 3 May, card-not-present\n  Reason          : cardholder says goods not received\n  Raised by       : cardholder, with issuer\n  Status          : upheld by issuer, reversed via network\n  Merchant action : respond under network rules\n  Merchant data   : courier proof of delivery, signed 6 May\n  Refund already issued by merchant: none"},
    {"topic":"card-payment-processing","section":"Security: tokenization, EMV and 3-D Secure","question":"An attacker steals this table from a merchant database. Why is the damage limited?","options":["The tokens replace card numbers and are useless if stolen","The expiry dates are too old to be used","EMV chips will block every online use of these cards","3-D Secure codes are included, so issuers reject them"],"correct":0,"explanation":"Tokenization replaces the real card number with a token that's useless if stolen. EMV protects card-present payments and 3-D Secure is a separate online check.","code":"Table: saved_cards (stolen extract)\n  customer_id  card_ref                 expiry  brand\n  10021        tok_9f3a7c21e0b44d18     09/27   VISA\n  10022        tok_51bd0e9aa7c34f02     11/26   MC\n  10023        tok_c08e66f1d2a94b77     03/28   VISA\n\nReal card numbers are stored only by the token provider.\nRows stolen: 3 of 3"},
    {"topic":"card-payment-processing","section":"Security: tokenization, EMV and 3-D Secure","question":"Fraud data for a merchant is below. Which control best targets the remaining losses?","options":["Add EMV chips to every in-store terminal","Remove tokenization from saved online cards","Add 3-D Secure to online checkout payments","Stop issuing refunds for online orders"],"correct":2,"explanation":"Losses sit in card-not-present online sales, where fraud risk is higher. 3-D Secure adds an extra issuer check, such as a one-time code, for online payments.","code":"Fraud review - last 90 days\n  Channel               Sales     Fraud losses\n  In-store chip (EMV)   $1.2m     $300\n  In-store swipe        $0.0m     $0\n  Online checkout       $0.9m     $14,600\n  Phone orders          $0.1m     $900\n\nCards in-store already use EMV."},
    {"topic":"card-payment-processing","section":"Card types and channels","question":"Which transactions in this log are card-not-present?","options":["T1 and T4","T2 and T5","T3 only","T2, T3 and T5"],"correct":3,"explanation":"Card-present payments happen in person at a terminal (T1, T4). Online, phone and card-on-file payments (T2, T3, T5) are card-not-present, where fraud risk is higher.","code":"Terminal and channel log\n  T1  Supermarket, chip inserted, PIN entered\n  T2  Online store checkout, card number typed\n  T3  Hotel booking taken by phone\n  T4  Cafe, contactless chip tap\n  T5  App subscription renewal, card on file\n\nMark the card-not-present ones."},
    {"topic":"card-payment-processing","section":"Card types and channels","question":"Three cards each make a $90 purchase. Which statement about where the money comes from is correct?","options":["C2 is declined; C1 and C3 are approved","C1 is declined, because debit cards use credit","All three are approved, as each is under $100","C3 is declined, as prepaid cards need a bank account"],"correct":0,"explanation":"Debit spends from the bank account (400 covers 90), prepaid spends its preloaded balance (120 covers 90) and credit spends against the limit (only 50 left, so 90 is refused).","code":"Card     Type      Status before purchase\nC1       Debit     bank account balance $400\nC2       Credit    limit $1,000, used $950\nC3       Prepaid   preloaded balance $120\n\nEach card attempts a $90 purchase.\nIssuer approves if funds or limit allow.\nNo other holds on any of the cards."},
    {"topic":"card-payment-processing","section":"Practical: simulate a card payment","question":"In this simulation of a $100 payment, which recorded effect is wrong?","options":["Step 2, as approval doesn't affect the balance","Step 6, as refunds only reach the merchant","Step 3, as capture removes another $100","Step 5, as the $100 was already held at step 2"],"correct":3,"explanation":"The hold at authorization already reduced the available balance by $100. Settlement moves that held money; it shouldn't take another $100 from the cardholder.","code":"Step  Message                 Effect on cardholder's available balance\n1     Auth request $100       none yet\n2     Auth approved           -$100 (hold placed)\n3     Capture $100            no further change\n4     Clearing                no further change\n5     Settlement              -$100 again (funds move)\n6     Refund $100 later       +$100\n\nStarting available balance: $700"},
    {"topic":"card-payment-processing","section":"Practical: simulate a card payment","question":"In what order do the funds travel when this payment settles?","options":["Acquirer -> network -> issuer -> merchant","Gateway -> processor -> acquirer -> merchant","Network -> issuer -> acquirer -> merchant","Issuer -> network -> acquirer -> merchant"],"correct":3,"explanation":"In settlement, funds move from the issuer through the network to the acquirer, which pays the merchant. The gateway and processor handle technical processing, not funds.","code":"Participants in a $100 card payment\n  Cardholder  - account at Issuer Bank\n  Merchant    - account at Acquirer Bank\n  Card network\n  Gateway and processor (technical only)\n\nSettlement leg - funds move:\n  ? -> ? -> ? -> merchant"},
    {"topic":"card-payment-processing","section":"Why should you know this?","question":"A merchant asks why their sales and payout differ. Which answer is right?","options":["Yes; with no refunds the payout must equal sales","No; interchange and acquirer and processor fees cut it","The issuer kept $280 as a hold that wasn't released","The gateway rounds every sale down to whole dollars"],"correct":1,"explanation":"With no refunds, chargebacks or pending items, the gap is fees: interchange paid to the issuer plus the merchant's fees to its acquirer and processor.","code":"Merchant dashboard - March\n  Gross card sales        : $10,000.00\n  Card payouts received   : $9,720.00\n  Refunds issued          : $0.00\n  Chargebacks             : $0.00\n  Pending settlements     : $0.00\n\nMerchant: \"$280 is missing - is it a bug?\""},
    {"topic":"card-payment-processing","section":"Authorization, capture, clearing and settlement","question":"Which step in this log is missing, so the merchant will never be paid for order 92?","options":["Capture, confirming the merchant wants the amount","Authorization, since the hold expired","Clearing, since the network lost the file","Settlement, since the run was skipped"],"correct":0,"explanation":"Capture is the merchant confirming it wants the authorized amount. Without it, the transaction is never cleared or settled, so no money moves and the hold simply expires.","code":"Order 92 - $48.00\n  09:14  Authorization request sent\n  09:14  Issuer APPROVED, hold placed\n  09:15  Order shipped to customer\n  --     (no capture record)\n  next day 02:00  Clearing file: order 92 not included\n  next day 15:00  Settlement: order 92 not included\n  day 8   Hold expires on cardholder's account"},
    {"topic":"card-payment-processing","section":"Fees and interchange","question":"Which statement about interchange is false?","options":["It is paid by the issuer to the merchant's acquirer","It is paid by the acquirer to the issuer","It is set by the card network","It is one reason a merchant receives less than the sale"],"correct":0,"explanation":"Interchange flows the other way: from the acquirer to the issuer, at a rate the network sets. Together with the acquirer and processor fees, it reduces the merchant's payout."},
    {"topic":"card-payment-processing","section":"Authorization, capture, clearing and settlement","question":"A developer marks orders \"paid\" as soon as the authorization is approved. Why is that wrong?","options":["Authorization is done by the acquirer, not the issuer","Authorization moves the funds, but only after clearing","Authorization is only needed for card-present payments","Approval only places a hold; money comes after settlement"],"correct":3,"explanation":"Authorization doesn't mean the merchant has the money. The issuer places a hold, and funds arrive only after capture, clearing and settlement."},
    {"topic":"card-payment-processing","section":"The participants","question":"Which participant sets the rules a merchant must follow to respond to a chargeback?","options":["The gateway, because it carries the checkout data","The card network, which sets rules between the banks","The processor, because it handles the transactions","The issuer, because it upheld the cardholder's dispute"],"correct":1,"explanation":"The card network routes messages and sets the rules between acquirers and issuers; chargebacks and merchant responses follow those network rules."},
    {"topic":"card-payment-processing","section":"Security: tokenization, EMV and 3-D Secure","question":"Why are cloned magnetic-stripe copies of an EMV card hard to use at chip terminals?","options":["The chip creates a unique code for each payment","The chip encrypts the card number with the PIN","The chip replaces the card number with a token","The chip sends a one-time code to the cardholder"],"correct":0,"explanation":"EMV chips create a unique code for each card-present payment, so copied data can't simply be replayed. Tokens and one-time codes are other controls."},
    {"topic":"card-payment-processing","section":"Refunds, disputes and chargebacks","question":"A customer wants money back for a faulty item and the merchant agrees. What should happen?","options":["The customer raises a chargeback with the network","The issuer reverses the payment as a chargeback","The merchant initiates a refund to the card","The acquirer cancels the original authorization"],"correct":2,"explanation":"A refund is initiated by the merchant to return money. Disputes and chargebacks are for when the cardholder challenges a transaction through the issuer."},
    {"topic":"card-payment-processing","section":"Card types and channels","question":"Why does online checkout usually add an extra step that a chip-and-PIN terminal doesn't?","options":["Online payments always use prepaid cards","Chip terminals can't run issuer authorization","Online payments skip clearing and settlement","Card-not-present payments carry higher fraud risk"],"correct":3,"explanation":"Card-not-present payments have higher fraud risk, so extra checks like 3-D Secure are used. Card-present chip payments are protected by EMV."},
    {"topic":"bank-transfers-and-cross-border-payments","section":"FX, spreads and fees","question":"How many US dollars does the recipient finally receive?","options":["USD 1,009.38","USD 985.00","USD 975.00","USD 1,000.00"],"correct":2,"explanation":"161,500 - 1,500 = 160,000 JMD, which converts to 1,000 USD at 160. The intermediary and receiving banks then take 15 and 10, leaving 975.","code":"Transfer quote - Kingston to Miami\n  Sender pays                 : JMD 161,500\n  Sending bank fee            : JMD 1,500 (taken before conversion)\n  Bank's USD selling rate     : JMD 160.00 per USD\n  Intermediary bank fee       : USD 15.00\n  Receiving bank fee          : USD 10.00\n\nRecipient credited          : USD ?"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"FX, spreads and fees","question":"The bank's quote board is below. What is its spread on USD, and who earns it?","options":["JMD 4.00 per USD, earned by the recipient's bank","JMD 8.00 per USD, part of Harbour Bank's income","JMD 12.00 per USD, paid to the intermediary bank","JMD 8.00 per USD, paid to the central bank as a tax"],"correct":1,"explanation":"The spread is sell minus buy: 160 - 152 = 8 JMD per USD. It is the difference between the rates a bank buys and sells at, and part of its income.","code":"FX board - Harbour Bank, 10:00\n  Currency   Bank buys at   Bank sells at   Mid-market\n  USD        JMD 152.00     JMD 160.00      JMD 156.00\n  GBP        JMD 190.00     JMD 202.00      JMD 196.00\n\nCustomer converts JMD into USD to send abroad.\n\"Spread\" = difference between the bank's buy and sell rates.\nQuestion: spread on USD = ?"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Correspondent banks, Nostro and Vostro","question":"From each bank's side, what is account 3104-USD called?","options":["Nostro for CNB; Vostro for First Union","Vostro for CNB; Nostro for First Union","Nostro for both banks, as it is in USD","Vostro for both banks, as it is held abroad"],"correct":0,"explanation":"Nostro is \"our account with you\": CNB's account at a foreign bank, in that country's currency. The same account seen from First Union's side is a Vostro, \"your account with us\".","code":"Account 3104-USD\n  Held at        : First Union Bank, New York\n  Account owner  : Caribbean National Bank, Kingston\n  Currency       : USD\n  Purpose        : settle CNB's USD payments to US banks\n\nView 1: Caribbean National Bank's books\nView 2: First Union Bank's books"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"International wires and SWIFT","question":"The beneficiary bank received the message but the customer has no funds. What does the trace show?","options":["SWIFT carries the message; money moves through bank accounts","SWIFT failed to deliver the message, so it must be resent","The beneficiary bank should credit on the message alone","SWIFT settles at end of day, so funds arrive at 17:00"],"correct":0,"explanation":"SWIFT provides messaging, not settlement. It tells banks what to pay, while the money moves through accounts the banks hold with each other, here via the correspondent.","code":"Payment trace - ref INT-55821\n  10:02  Originating bank: payment message sent over SWIFT\n  10:03  Beneficiary bank: message received and validated\n  10:03  Beneficiary bank: awaiting cover funds\n  14:30  Correspondent: debit from originator's account pending\n  16:45  Status: NOT CREDITED\n\nCustomer: \"The bank got the SWIFT, so where is my money?\""},
    {"topic":"bank-transfers-and-cross-border-payments","section":"International wires and SWIFT","question":"Two versions of the same payment instruction are shown. What does the second gain under ISO 20022?","options":["It settles the payment, while A only sends a message","It removes the need for correspondent banks","It skips sanctions screening because data is tagged","It carries structured data, richer than older formats"],"correct":3,"explanation":"ISO 20022 is the modern standard for structured payment messages, with richer data than older formats. It is still messaging, not settlement.","code":"Version A (older free-text style)\n  :70: INV 2231 MAR SUPPLIES RAMIREZ TRADING KGN\n\nVersion B (ISO 20022 style)\n  <Dbtr><Nm>Ramirez Trading</Nm></Dbtr>\n  <PstlAdr><TwnNm>Kingston</TwnNm></PstlAdr>\n  <RmtInf><Ustrd>Invoice 2231</Ustrd></RmtInf>\n  <Purp>Supplies, March</Purp>"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Compliance, tracking and investigations","question":"A sent payment arrived short. Where should the investigation focus first?","options":["The originating bank, which sent the wrong amount","Intermediary 2, which forwarded USD 20 less","The beneficiary bank, which credited too little","Intermediary 1, which received the first message"],"correct":1,"explanation":"Tracking the chain shows each bank's amounts: Intermediary 2 received 2,000 but forwarded 1,980, so the shortfall happened there, most likely an intermediary fee.","code":"Tracker - payment CBP-3390 (USD 2,000.00 sent)\n  Bank                     Received      Forwarded\n  Originating bank         2,000.00      2,000.00\n  Intermediary 1 (Miami)   2,000.00      2,000.00\n  Intermediary 2 (NY)      2,000.00      1,980.00\n  Beneficiary bank         1,980.00      credited 1,980.00\n\nCustomer complaint: \"USD 20 missing\""},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Compliance, tracking and investigations","question":"Why is this payment held, and what should support tell the customer?","options":["It's being checked against a sanctions list before sending","A technical timeout; it will retry automatically soon","The amount is above the SWIFT message limit","The FX rate expired, so a new quote is required"],"correct":0,"explanation":"Cross-border payments are checked against sanctions lists before they're sent. A possible match holds the payment until compliance confirms or clears it, so support should say it is under review.","code":"Payment PX-1180 status\n  Sender         : local importer\n  Beneficiary    : overseas trading company\n  Amount         : USD 48,000\n  Screening      : beneficiary name similar to a sanctions list entry\n  Status         : HELD - compliance review\n  Next step      : compliance team confirms or clears the match\n  Customer asks : \"why hasn't my payment gone yet?\""},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Example: an international transfer","question":"An engineer drafted this flow for an international transfer. Which step is wrong?","options":["S2, because only the beneficiary bank checks payments","S5, because correspondents are only for domestic payments","S4, because the messaging network doesn't move money","S6, because checks are done once at the originating bank"],"correct":2,"explanation":"Settlement happens through the relevant accounts, via correspondents where required; the messaging network only carries instructions. Each bank performs its own validation and checks.","code":"International transfer - draft flow\n  S1  Sender instructs the originating bank\n  S2  Originating bank runs validation and compliance checks\n  S3  Originating bank sends a payment message to the beneficiary bank\n  S4  The messaging network debits the sender and credits the recipient\n  S5  Correspondent banks are used where no direct relationship exists\n  S6  Beneficiary bank runs its own checks\n  S7  Beneficiary bank credits the recipient"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Domestic transfers","question":"How should each of these transfers be classified?","options":["D1 intrabank; D2, D3 and D4 interbank","D1 and D2 intrabank via RTGS; D3 and D4 internal","D1 and D2 intrabank; D3 and D4 interbank","All four interbank, as they leave the customer's account"],"correct":2,"explanation":"Intrabank means between accounts at the same bank (D1, D2). Interbank means between banks over a domestic rail such as EFT, ACH or RTGS (D3, D4).","code":"Customer at Seaview Bank - today's transfers\n  D1  To own savings account at Seaview Bank\n  D2  To a landlord at Seaview Bank\n  D3  To a supplier at Mountain Bank via the EFT system\n  D4  To a car dealer at Mountain Bank via RTGS\n\nClassify each as intrabank or interbank.\n(Seaview Bank and Mountain Bank are separate banks.)"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Practical: Jamaica to the US","question":"This plan traces a payment from Jamaica to the US. Which line is inaccurate?","options":["Line 1, as conversion only happens at the US bank","Line 3, as screening happens only after arrival","Line 4, as intermediaries never charge fees","Line 6, as later fees can reduce what arrives"],"correct":3,"explanation":"Sending, intermediary and receiving banks may each charge fees, which is why the amount received can be less than expected. The other lines match the lesson's trace.","code":"Trace plan - JMD account in Kingston to USD account in Texas\n  1  Sender's bank converts JMD to USD at its rate\n  2  Sender's bank may charge a sending fee\n  3  Payment screened against sanctions lists before sending\n  4  An intermediary bank in the US may forward it and take a fee\n  5  The receiving bank in Texas may charge a fee\n  6  The recipient is guaranteed the exact USD amount quoted\n  7  Each bank may take hours or days for its step"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Correspondent banks, Nostro and Vostro","question":"Why does this payment route through Bank X?","options":["Bank X is the only bank allowed to use SWIFT","Bank X converts the message format to ISO 20022","P and R have no direct relationship; X links them","Bank X is a central bank that settles all USD"],"correct":2,"explanation":"When the sending and receiving banks have no direct relationship, the payment goes through correspondent or intermediary banks. Bank X holds accounts for both, so it can move the money between them.","code":"Routing table - payment from Bank P (Kingston) to Bank R (Denver)\n  Direct relationship P <-> R  : none\n  P holds USD Nostro at        : Bank X (New York)\n  R holds account at           : Bank X (New York)\n  Proposed route               : P -> X -> R\n\nEngineer's question: \"Why not send straight to R?\"\nCurrency of payment: USD"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"FX, spreads and fees","question":"The recipient got less than at the mid-market rate. Which explanation fits the quote?","options":["The bank made a calculation error of EUR 27.50","An intermediary took a hidden fee of exactly EUR 27.50","The receiving bank charged a fee of EUR 27.50","The EUR 27.50 gap is the bank's exchange spread"],"correct":3,"explanation":"2,500 x 0.9090 = 2,272.50 versus 2,300.00 at mid-market. The worse customer rate is the exchange spread, part of the bank's income even when no fee is shown.","code":"Quote - EUR transfer\n  Amount converted       : USD 2,500.00\n  Mid-market rate        : 0.9200 EUR per USD\n  Bank's customer rate   : 0.9090 EUR per USD\n  Transfer fee shown     : USD 0.00 (\"no fee!\")\n  Recipient receives     : EUR 2,272.50\nAt mid-market it would be EUR 2,300.00.\nDifference: EUR 27.50"},
    {"topic":"bank-transfers-and-cross-border-payments","section":"International wires and SWIFT","question":"A product manager says \"we joined SWIFT, so our payments now settle instantly\". What is the flaw?","options":["SWIFT is for domestic payments only","SWIFT carries messages; settlement is via bank accounts","SWIFT is a card network, not a bank network","SWIFT messages are slower than settlement itself"],"correct":1,"explanation":"SWIFT provides messaging, not settlement. It tells banks what to pay, while the money moves through accounts the banks hold with each other."},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Why should you know this?","question":"A recipient in the US got less than a Jamaican sender expected. Which pair of causes does the lesson give?","options":["FX conversion and intermediary fees","Settlement risk and liquidity risk","Clearing house netting and cut-off times","Tokenization and 3-D Secure checks"],"correct":0,"explanation":"The lesson's use case explains a short international payment by FX and intermediary fees. Sending and receiving banks may also take fees along the way."},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Correspondent banks, Nostro and Vostro","question":"A bank in Jamaica wants to pay out in euros. Which account would it typically hold to do this?","options":["A Nostro in EUR at a bank in the euro area","A Vostro in JMD at its own head office","A suspense account in EUR at the central bank","A Vostro in USD at a correspondent in New York"],"correct":0,"explanation":"A Nostro is the bank's own account at a foreign bank, usually in that country's currency. Holding EUR at a euro-area bank lets it settle euro payments."},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Compliance, tracking and investigations","question":"Which step should come first when a customer reports an international payment never arrived?","options":["Resend the same payment straight away","Credit the recipient from the bank's own funds","Ask the recipient's bank to reverse the FX","Open an investigation to track where it stopped"],"correct":3,"explanation":"When a payment goes missing, banks open an investigation and track it through the chain of banks. Resending first risks paying twice."},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Example: an international transfer","question":"Which statement about checks on an international transfer is true?","options":["Only the originating bank screens the payment","Each bank does its own validation and checks","Only the beneficiary bank validates the details","Correspondent banks skip compliance checks"],"correct":1,"explanation":"In the lesson's example, each bank performs its own validation, compliance checks and processing as the payment passes through."},
    {"topic":"bank-transfers-and-cross-border-payments","section":"Domestic transfers","question":"A customer moves money to a friend at another bank in the same country. What carries it?","options":["A domestic rail such as EFT, ACH or RTGS","SWIFT, since every interbank payment uses it","A Nostro account at a foreign correspondent","The bank's ledger alone, as it is intrabank"],"correct":0,"explanation":"An interbank transfer moves money between banks over a domestic rail such as EFT, ACH or RTGS. Only intrabank transfers stay inside one bank."},
    {"topic":"clearing-settlement-and-reconciliation","section":"Practical: reconcile three reports","question":"Reconcile the three reports. Which finding is correct?","options":["R-103 is a duplicate; R-104 is missing from the ledger","R-105 is a timing difference; R-102 is unmatched","R-103 is unmatched by amount; R-104 is duplicated by the processor","R-104 is missing from settlement; R-105 is a duplicate"],"correct":2,"explanation":"R-103 is in all three but the ledger amount differs (18.50 vs 81.50, likely a transposed entry). The processor lists R-104 twice while the ledger and settlement have it once, so that is a duplicate.","code":"Ledger              Processor report       Settlement report\nID     Amount       ID     Amount          ID     Amount\nR-101  $40.00       R-101  $40.00          R-101  $40.00\nR-102  $65.00       R-102  $65.00          R-102  $65.00\nR-103  $18.50       R-103  $81.50          R-103  $81.50\nR-104  $22.00       R-104  $22.00          R-104  $22.00\n                    R-104  $22.00          R-105  $30.00\nR-105  $30.00"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Practical: reconcile three reports","question":"In the same reports, which record is most likely wrong for R-103?","options":["The processor report, as it disagrees with the ledger","The settlement report, as it copies the processor","None; a $63 gap is within normal tolerance","The ledger, as both other sources and the cash say $81.50"],"correct":3,"explanation":"Deciding which record is wrong is part of the practical: two independent sources and the settled cash agree on 81.50, so the ledger entry is wrong and needs a correcting entry.","code":"Ledger              Processor report       Settlement report\nID     Amount       ID     Amount          ID     Amount\nR-101  $40.00       R-101  $40.00          R-101  $40.00\nR-102  $65.00       R-102  $65.00          R-102  $65.00\nR-103  $18.50       R-103  $81.50          R-103  $81.50\nR-104  $22.00       R-104  $22.00          R-104  $22.00\n                    R-104  $22.00          R-105  $30.00\nR-105  $30.00\n\nSettled cash for R-103 at the bank: $81.50"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Common discrepancies","question":"The statement and ledger differ by $16.00. Which pair of discrepancies explains it?","options":["P4 and P5 are the same payment entered twice","P4 is only in the ledger; P5 is only on the statement","P5 is a duplicate of P3 posted by the bank","P1 to P3 are unmatched because totals differ"],"correct":1,"explanation":"P4 appears only in the ledger and P5 only on the statement: two missing transactions. 58.00 - 42.00 = 16.00, which is the whole difference.","code":"Ledger (31 Mar)          Bank statement (31 Mar)\nID    Amount             ID    Amount\nP1    $120.00            P1    $120.00\nP2    $75.50             P2    $75.50\nP3    $300.00            P3    $300.00\nP4    $42.00             P5    $58.00\nTotal $537.50            Total $553.50\n\nDifference: statement - ledger = $16.00"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Common discrepancies","question":"How should this break be classified?","options":["A timing difference caused by the cut-off","A duplicate transaction, as it appears in both sources","A missing transaction, as March's statement lacks it","An unmatched transaction needing a correcting entry"],"correct":0,"explanation":"Both records are correct but fall on different days because the entry was posted after the cut-off. Timing differences clear by themselves on the next day's statement.","code":"Reconciliation break #B-2207\n  Ledger entry       : ID TX-8812, $1,400.00, posted 31 Mar 23:52\n  Bank statement     : ID TX-8812, $1,400.00, value date 1 Apr\n  Rail cut-off       : 23:00\n  Status (both)      : completed\n  Amount difference  : none\n  Reference match    : exact\n  Next day's statement : break clears by itself"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Settlement concepts","question":"The clearing house nets these payments. Which banks pay in, and how much?","options":["Y pays $350 and Z pays $150","W pays $50 and X pays $450","Y pays $750 and Z pays $250","X pays $700 and Y pays $750"],"correct":0,"explanation":"W: in 950, out 900 (+50). X: in 1,150, out 700 (+450). Y: in 400, out 750 (-350). Z: in 100, out 250 (-150). Only Y and Z pay in, 500 in total, instead of 2,600 gross.","code":"Clearing cycle 2 - four members\n  Payer   Payee   Amount\n  W       X       $900\n  X       Y       $400\n  Y       W       $650\n  X       W       $300\n  Z       X       $250\n  Y       Z       $100\nSettlement: net, at end of cycle"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Settlement concepts","question":"Operations wants to undo this payment through the system. What does the log tell you?","options":["The reversal will succeed, as it's the same day","Clearing can be rerun to cancel the settlement","The payment can be deleted from the settlement report","It can't be reversed by the system; a new entry is needed"],"correct":3,"explanation":"Finality is the point after which a settled payment can't be reversed by the system. Getting money back needs a new transaction, never an edit or deletion of the settled record.","code":"Payment SP-6610 - $25,000\n  10:01  Received by clearing house\n  10:01  Obligation calculated\n  10:15  Settled in central bank settlement account\n  10:15  Status: FINAL\n  11:30  Customer: \"sent to the wrong account, please reverse\"\n  11:31  Ops: request system reversal of SP-6610\n  Settlement system reply: pending"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Suspense accounts","question":"What is the suspense account balance at the end of this log?","options":["$0.00, as suspense always nets to zero","$1,640.40, the total that went in","$390.40, the items not moved to the customer","$310.00, the item still unallocated"],"correct":3,"explanation":"1,250 and 80.40 were moved out once matched, leaving the 310.00 credit from Day 3 still unallocated. It must be investigated and cleared, not left there.","code":"Suspense account 9900 - movements\n  Day 1  IN   $1,250.00  incoming credit, no matching customer ref\n  Day 1  IN   $80.40     card settlement, unknown merchant ID\n  Day 2  OUT  $1,250.00  matched to customer 4471, moved to account\n  Day 3  IN   $310.00    statement credit, no ledger entry\n  Day 4  OUT  $80.40     merchant ID found, allocated\n\nOpening balance Day 1: $0.00"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Suspense accounts","question":"An audit finds this suspense report. What is the problem?","options":["S-01 and S-04 should not be in suspense at all","S-02 and S-03 were left there instead of being resolved","Suspense items should be deleted once books balance","The account must always be empty at the end of each day"],"correct":1,"explanation":"A suspense account temporarily holds unmatched amounts so the books balance while they're investigated. Items must be resolved and cleared, not left for months with no owner.","code":"Suspense ageing report - 30 June\n  Item    Amount       Days in suspense   Owner\n  S-01    $2,400.00    3                  Recon team\n  S-02    $15.20       214                none\n  S-03    $970.00      188                none\n  S-04    $600.00      1                  Recon team\nNote: \"S-02 and S-03 balance the books, so no action needed\"\nPolicy: suspense items must be resolved and cleared"},
    {"topic":"clearing-settlement-and-reconciliation","section":"What reconciliation compares","question":"Which field causes this pair to fail matching?","options":["Status","Identifier","Amount","Date"],"correct":0,"explanation":"Each record should match on identifier, amount, date and status. Here the processor shows a reversal the ledger doesn't reflect, so it's an exception to investigate.","code":"Match attempt - ledger vs processor\n  Field        Ledger          Processor\n  Identifier   TRX-30091       TRX-30091\n  Amount       $210.00         $210.00\n  Date         14 Aug          14 Aug\n  Status       SETTLED         REVERSED\n  Currency     USD             USD\nRule: records match only if every key field agrees"},
    {"topic":"clearing-settlement-and-reconciliation","section":"What reconciliation compares","question":"An engineer lists reconciliation jobs. Which line pairs the wrong sources?","options":["J1","J2","J3","J4"],"correct":3,"explanation":"Reconciliation compares the bank statement with the ledger, the processor's report with the ledger, and settlement reports with expected obligations. A marketing list is not a financial record.","code":"Daily reconciliation jobs\n  J1  bank statement          vs  general ledger\n  J2  processor report        vs  general ledger\n  J3  settlement report       vs  expected obligations\n  J4  marketing campaign list vs  settlement report\n\nEach job matches on identifier, amount, date and status.\nJ4 owner: unknown"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Exception resolution","question":"This exception was closed. Which required step is missing?","options":["Investigating the source records","Finding the cause of the break","Documenting the resolution","Correcting the record with proper entries"],"correct":2,"explanation":"Resolution means identify, investigate the source records, find the cause, correct the right record with proper entries, and document it. Empty notes and no closer mean nothing records what was done.","code":"Exception EX-4120 - unmatched amount, $45.00\n  1  Identified by nightly recon job\n  2  Source records pulled: ledger, processor, statement\n  3  Cause: fee booked twice by a manual journal\n  4  Correcting journal posted to reverse the extra fee\n  5  Status: CLOSED\n  Notes: (empty)\n  Closed by: (blank)"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Exception resolution","question":"The ledger shows a payment $9.00 too high. Which fix follows the lesson?","options":["Option A","Option B","Option C","Option D"],"correct":2,"explanation":"The right record is corrected with proper entries, so the audit trail stays complete. Editing or deleting the original row hides what happened, and ignoring it leaves the break open.","code":"Ledger row\n  id: L-7781  account: 4410  amount: 129.00  memo: card settlement\nProcessor and settlement: 120.00 for the same id\nCause found: keying error\n\nOption A: UPDATE ledger SET amount = 120.00 WHERE id = 'L-7781'\nOption B: DELETE the row and insert another for 120.00\nOption C: post a correcting entry of -9.00 linked to L-7781\nOption D: leave it; the next recon will absorb it"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Why should you know this?","question":"A batch file arrives twice. What should the import check catch before posting?","options":["Post it; files can't be duplicated by the processor","Post it, then reverse the extra rows next day","Post half, to split the risk across two days","Hold it as duplicates, since every id was posted"],"correct":3,"explanation":"Every transaction id in the second file was already posted, so these are duplicate transactions. Detecting them before posting is one of the lesson's use cases.","code":"Import log - processor batch files\n  08:00  file BATCH-0418.csv  412 rows  total $51,220.40  POSTED\n  08:07  file BATCH-0418.csv  412 rows  total $51,220.40  RECEIVED\n         first id: TX-77001   last id: TX-77412\n         ids already posted at 08:00: 412 of 412\n\nAction for the 08:07 file?\n(rows are identical, id by id)"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Authorization, clearing and settlement","question":"What is wrong with this draft reference table?","options":["Authorization and clearing are swapped","Clearing and settlement are swapped","Authorization and settlement are swapped","None; the table matches the lesson"],"correct":1,"explanation":"Clearing exchanges the details and works out obligations; settlement actually moves the money to discharge them. The draft swapped those two rows.","code":"Stage reference - draft for trainee staff\n  Stage          What it does\n  Authorization  approves the transaction, may reserve funds\n  Clearing       moves money between banks to pay obligations\n  Settlement     exchanges details and works out obligations\n\nReviewer: \"Two rows are swapped.\"\nClearing house: receives transactions, calculates, arranges settlement"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Settlement concepts","question":"Which job in this schedule is end-of-day processing?","options":["The 23:30 job","The 12:00 settlement run","The 15:00 settlement run","The Sunday 02:00 window"],"correct":0,"explanation":"End-of-day processing is batch jobs that close the day, post interest and fees and produce reports. The midday runs are intraday settlement.","code":"Core banking schedule\n  09:00-17:00  Instant payments credited as they arrive\n  12:00        Intraday settlement run with central bank\n  15:00        Intraday settlement run with central bank\n  23:30        Close the day, post interest and fees, produce reports\n  Sun 02:00    Database maintenance window\n\nWhich job is the end-of-day processing?"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Authorization, clearing and settlement","question":"Payments clear at the times below. In which settlement cycle does C3 settle?","options":["17:30, the first cycle after it cleared","13:30, the cycle nearest to its clearing time","09:30 on the next business day","At 13:45, since it settled when it cleared"],"correct":0,"explanation":"Clearing and settlement are separate: C3 cleared at 13:45, after the 13:30 cycle started, so it waits for the 17:30 settlement cycle.","code":"Settlement cycles (schedule): 09:30, 13:30, 17:30\nA cycle settles everything cleared before it starts.\n\nItem  Cleared at\nC1    08:55\nC2    13:10\nC3    13:45\nC4    17:20\n\nWhich cycle settles C3?"},
    {"topic":"clearing-settlement-and-reconciliation","section":"Common discrepancies","question":"Which statement about the four discrepancy types is false?","options":["A missing transaction is in one record but not the other","A duplicate is the same transaction recorded twice","An unmatched one differs in amount, date or reference","A timing difference means one of the records is wrong"],"correct":3,"explanation":"Timing differences are correct records that fall on different days because of cut-offs. Nothing needs to be corrected; they align on the next day."},
    {"topic":"clearing-settlement-and-reconciliation","section":"Suspense accounts","question":"Why use a suspense account rather than leaving an unidentified credit off the books?","options":["So the item can be written off at year end without review","So the books still balance while the item is investigated","So the amount is paid back to the sender automatically","So the item is hidden from the reconciliation report"],"correct":1,"explanation":"A suspense account temporarily holds amounts that can't be matched or allocated so the books still balance. Items must still be investigated and cleared."},
    {"topic":"clearing-settlement-and-reconciliation","section":"Authorization, clearing and settlement","question":"Which statement about a clearing house is correct?","options":["It calculates what each bank owes and arranges settlement","It authorizes each card payment for the issuer","It replaces settlement, since obligations cancel out","It edits ledgers at member banks when there are breaks"],"correct":0,"explanation":"A clearing house receives transactions from many banks, calculates what each owes and arranges settlement. Banks then settle through settlement accounts, often at the central bank."},
    {"topic":"clearing-settlement-and-reconciliation","section":"Why should you know this?","question":"Your ledger shows a payment as settled but the processor's report doesn't have it. What is the right first step?","options":["Delete the ledger entry so the two records agree","Copy the ledger entry into the processor report","Open an exception and investigate both source records","Move the amount to suspense and close the case"],"correct":2,"explanation":"The gap becomes an exception: identify it, investigate the source records, find the cause, then correct the right record with proper entries and document it."},
    {"topic":"clearing-settlement-and-reconciliation","section":"Exception resolution","question":"Why is \"fix the record that is easiest to change\" a bad rule for reconciliation breaks?","options":["Because breaks should always be fixed in the ledger","Because processors never make mistakes in reports","Because any change requires a new settlement cycle","Because the cause decides which record is wrong"],"correct":3,"explanation":"Exception resolution means investigating the source records and finding the cause, then correcting the record that is actually wrong. Convenience doesn't decide it."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Failed, declined, pending and stuck","question":"Which mapping of these four transactions to statuses is correct?","options":["T1 failed, T2 stuck, T3 pending, T4 declined","T1 declined, T2 stuck, T3 pending, T4 rejected","T1 declined, T2 pending, T3 stuck, T4 rejected","T1 rejected, T2 pending, T3 stuck, T4 declined"],"correct":2,"explanation":"Insufficient funds is a declined authorization; invalid account details is rejected or failed. T2 is pending within normal time, while T3 has been pending far longer than expected, so it's stuck.","code":"Transaction monitor - 11:00\n  ID    Submitted   Normal time   Detail\n  T1    10:58       2 minutes     authorization refused: insufficient funds\n  T2    10:59       2 minutes     awaiting confirmation from rail\n  T3    08:10       2 minutes     no response from rail since 08:10\n  T4    10:57       2 minutes     beneficiary account number invalid\n\nStatuses: declined, rejected/failed, pending, stuck"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Technical failures","question":"What went wrong in this log, and what should the client have done?","options":["The server failed twice; it should retry more often","It retried blindly; it should check the real status first","The ledger is wrong; TRF-901 should be deleted","Nothing; two debits are normal after a timeout"],"correct":1,"explanation":"After a timeout the caller doesn't know whether the other side processed the request. The first call had succeeded (TRF-901), so the blind retry created a duplicate.","code":"Payments API - client log\n  12:00:00  POST /transfers  {from: 4410, to: 7782, amount: 250.00}\n  12:00:30  ERROR: timeout after 30s (no response)\n  12:00:31  POST /transfers  {from: 4410, to: 7782, amount: 250.00}\n  12:00:32  201 Created  id=TRF-902\nLedger, account 4410, 12:00-12:01\n  TRF-901  debit 250.00\n  TRF-902  debit 250.00"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Technical failures","question":"Which failure type does this trace show?","options":["A partial failure: debit done, matching credit not","A network timeout; nobody knows if the debit happened","A duplicate transaction caused by a retry","A declined authorization for insufficient funds"],"correct":0,"explanation":"One step succeeded and another didn't: account A was debited but B was never credited. That's the lesson's example of a partial failure.","code":"Transfer TRF-5521 - $600.00, account A -> account B\n  step 1  validate request              OK\n  step 2  debit account A $600.00        OK\n  step 3  credit account B $600.00       ERROR: service unavailable\n  step 4  mark transfer complete         not run\n\nBalances after:\n  A: $1,400.00 (was $2,000.00)\n  B: $310.00   (was $310.00)"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Refunds, reversals and compensating transactions","question":"A duplicate $250 debit is corrected as shown. What is the final balance, and is the fix correct?","options":["$750.00, and the fix is correct","$500.00, because both debits still stand","$750.00, but TRF-902 should have been deleted","$1,000.00, because ADJ-118 cancels both debits"],"correct":0,"explanation":"1,000 - 250 - 250 + 250 = 750. Records are never edited or deleted to fix mistakes; a linked compensating entry undoes the duplicate and keeps the audit trail complete.","code":"Account 4410 - entries (opening balance $1,000.00)\n  TRF-901   debit    250.00   transfer to 7782\n  TRF-902   debit    250.00   duplicate of TRF-901 (retry)\n  ADJ-118   credit   250.00   compensates TRF-902, linked\nOriginal rows TRF-901 and TRF-902 are kept unchanged.\nNo other activity on the account.\n\nFinal balance = ?"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Refunds, reversals and compensating transactions","question":"A merchant refunds part of an order. Which account history is recorded correctly?","options":["History A","History B","History C","History D"],"correct":2,"explanation":"A refund returns funds, fully or partially, as a new linked transaction. The original sale stays as it was; editing or deleting it would break the audit trail.","code":"Order 3310, card sale $120.00, customer returns one item worth $45.00\n\nHistory A: sale row changed to $75.00\nHistory B: sale $120.00 deleted; replacement sale $75.00 inserted\nHistory C: sale $120.00 kept; refund $45.00 added, linked to sale\nHistory D: sale $120.00 kept; refund $120.00 added; resale $75.00\n\nRule: keep a complete audit trail\nWhich history is right?"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Disputes and chargebacks","question":"Is the merchant's evidence in time?","options":["No; the deadline was 13 Apr, so it's two days late","Yes; the deadline is 20 days after the 20 Mar dispute","Yes; the deadline is 22 Apr, 20 days after the sale","No; the deadline was 3 Apr, 10 days after the notice"],"correct":0,"explanation":"24 March plus 20 days is 13 April. Both sides must provide evidence within set time limits, so evidence sent on 15 April misses the window.","code":"Dispute timeline - card sale of $340.00\n  2 Mar   Sale\n  20 Mar  Cardholder disputes with issuer: \"item not as described\"\n  24 Mar  Chargeback notice sent to merchant\n          Network rule: merchant has 20 days from notice to respond\n  15 Apr  Merchant uploads photos and emails as evidence\n\nDeadline = 24 Mar + 20 days"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Disputes and chargebacks","question":"Which item in this evidence pack is least useful for the dispute?","options":["E1, because receipts only prove a sale took place","E2, because couriers are third parties","E3, because emails aren't accepted as evidence","E4, because it says nothing about this delivery"],"correct":3,"explanation":"Evidence such as receipts, delivery proof and communications supports a case. A marketing brochure doesn't show anything about this transaction or its delivery.","code":"Evidence pack - dispute D-7781 (\"goods never arrived\")\n  E1  Receipt showing order 5521 and the amount\n  E2  Courier proof of delivery, signed, with date\n  E3  Emails where the customer confirmed the address\n  E4  The merchant's marketing brochure for the product\n  E5  Delivery photo at the customer's door\n\nEach side may provide evidence within set time limits."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Exception queues and manual intervention","question":"Which item in this exception queue is not ready for staff to work on?","options":["Q-11","Q-12","Q-13","Q-14"],"correct":2,"explanation":"Each item needs enough context to investigate, a clear owner and an audit trail of what was done. Q-13 has none of the three.","code":"Exception queue - payments ops\n  Item   Context attached                 Owner      Audit trail\n  Q-11   ledger, rail record, customer    J. Brown   yes\n  Q-12   ledger, settlement report        M. Shah    yes\n  Q-13   \"something went wrong\"           none       no\n  Q-14   rail reject code, account data   A. Lewis   yes\n\nPolicy: context, clear owner, audit trail"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Exception queues and manual intervention","question":"Which customer update follows the lesson?","options":["Draft 1","Draft 2","Draft 3","Draft 4"],"correct":2,"explanation":"Customers should be kept informed with accurate, honest status updates. Draft 3 says what is known and what happens next; the others are false or silent.","code":"Situation: transfer T-920 has been pending 3 days; trace opened\nwith the beneficiary bank; no answer yet.\n\nDraft 1: \"Your payment was completed successfully.\"\nDraft 2: \"There is no problem on our side.\"\nDraft 3: \"Your payment is delayed. We've asked the receiving bank to\n          trace it and will update you by Friday.\"\nDraft 4: (no message until the trace is closed)"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Practical: the missing transfer","question":"The recipient says the money never arrived. Based on these checks, what is the right action?","options":["Reverse the debit now, as the recipient has nothing","Refund the customer and resend the transfer","Wait, since settled payments always arrive in 2 weeks","Trace with the beneficiary bank using RL-55812"],"correct":3,"explanation":"The money left the bank and settled, so it has stopped at the beneficiary bank. Tracing with the rail reference is right; reversing or refunding now risks paying twice.","code":"Investigation - transfer T-4410, $800.00\n  Transaction status      : COMPLETED (sent)\n  Ledger                  : customer debited $800.00, clearing credited\n  Rail record             : accepted, ref RL-55812\n  Settlement report       : settled with beneficiary bank, cycle 2\n  Beneficiary bank credit : not confirmed\n  Recipient               : \"nothing in my account\"\n  Options: wait, trace, reverse, refund"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Practical: the missing transfer","question":"For this missing transfer, which decision fits the records?","options":["Trace it with the beneficiary bank, as it settled","Reverse the debit with a linked entry and tell the customer","Wait for the next settlement cycle to include it","Delete the debit row from the ledger"],"correct":1,"explanation":"The rail rejected it and it never settled, so the money never left. The customer's debit must be reversed with a new linked entry (never deleted) and the customer told honestly.","code":"Investigation - transfer T-5017, $1,150.00\n  Transaction status : FAILED\n  Rail record        : REJECTED - beneficiary account closed\n  Ledger             : customer debited $1,150.00\n                       no credit back posted\n  Settlement report  : T-5017 not included\n  Customer           : \"debited but recipient has nothing\"\n  Options: wait, trace, reverse, refund"},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Technical failures","question":"The server sees the same request twice. Which records show a duplicate transaction?","options":["R1 and R2, as amount and accounts match","R1 and R3, as they repeat the same instruction","R2 and R4, as both came after a timeout","None; each request has a different Req number"],"correct":1,"explanation":"A duplicate is the same instruction processed twice, often after a retry. R1 and R3 carry the same instruction id; R2 is a separate payment the customer made on purpose.","code":"Transfer requests received\n  Req   Client instruction id   From    To      Amount\n  R1    INS-001                 4410    7782    $250.00\n  R2    INS-002                 4410    7782    $250.00\n  R3    INS-001                 4410    7782    $250.00\n  R4    INS-003                 4410    9001    $250.00\nBoth INS-001 and INS-002 were typed by the customer separately.\nR3 arrived 2 seconds after R1 timed out at the client."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Failed, declined, pending and stuck","question":"A transfer has shown \"pending\" for two days on a rail that normally takes ten minutes. What should happen?","options":["Treat it as stuck and investigate it","Nothing; pending means it is still processing","Mark it declined and tell the customer to retry","Resubmit it automatically to the rail"],"correct":0,"explanation":"Pending far longer than expected means stuck, which needs investigation. Resubmitting without knowing its real status risks a duplicate.","code":"Status history - TRF-7012\n  Mon 09:00  submitted\n  Mon 09:00  PENDING - awaiting rail confirmation\n  Mon 09:10  (typical completion time)\n  Tue 09:00  PENDING\n  Wed 09:00  PENDING\n  No error code, no reject, no settlement record\n  Customer: \"has my money gone?\""},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Why should you know this?","question":"An API timed out after debiting an account. Which order of steps matches the lesson?","options":["d, then a, then e","d, then b, then e","a, then b or c, then e","e, then d, then a"],"correct":2,"explanation":"After a timeout, check the transaction's actual status before trying again. Retrying first (step d) risks a duplicate.","code":"Runbook draft - timeout after debit\n  a  Look up the transaction's actual status\n  b  If completed: record it, no retry\n  c  If not processed: retry the same instruction\n  d  Retry immediately, then check status\n  e  Tell the customer the outcome\n\nPick the correct sequence."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Refunds, reversals and compensating transactions","question":"Which statement about correcting financial records is false?","options":["A refund can return part of the original amount","A reversal offsets an earlier transaction","A compensating entry undoes an earlier one's effect","A wrong amount may be edited if the customer agrees"],"correct":3,"explanation":"Financial records are never edited or deleted to fix mistakes; they're corrected with new entries so the audit trail stays complete, whatever the customer agrees."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Disputes and chargebacks","question":"A cardholder's dispute is upheld by the issuer. What happens to the payment?","options":["The merchant must issue a refund through the acquirer","It is reversed through the network as a chargeback","The acquirer deletes the original transaction record","The cardholder's bank waits for the next settlement cycle"],"correct":1,"explanation":"For cards, an upheld dispute leads to a chargeback under network rules; the merchant can still respond with evidence within set time limits."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Failed, declined, pending and stuck","question":"How does a declined payment differ from a rejected one?","options":["Declined is a refused authorization; rejected is an invalid request","Declined happens after settlement; rejected before clearing","Declined is temporary; rejected always means fraud","Declined is used for cards only; rejected for wires only"],"correct":0,"explanation":"Declined means the authorization was refused, such as for insufficient funds. Rejected or failed means the request was invalid or processing couldn't finish."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Technical failures","question":"Why is a network timeout risky for a payment system?","options":["The caller can't tell whether the other side processed it","The request is always lost, so funds never move","The other side always processed it, so it's complete","Timeouts only happen after settlement is final"],"correct":0,"explanation":"In a timeout the caller doesn't know whether the other side processed the request, so a blind retry may create a duplicate."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Exception queues and manual intervention","question":"Why do some transactions end up in an exception queue?","options":["Because they were too large for automatic posting","Because customers asked for a manual review","Because they settled in the end-of-day batch","Because the system couldn't resolve them automatically"],"correct":3,"explanation":"Transactions the system can't resolve automatically go into exception queues for operations staff, with context, an owner and an audit trail."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Refunds, reversals and compensating transactions","question":"A transfer was debited but not credited, and the debit can't simply be removed. What fixes it?","options":["Editing the debit row to zero","A compensating transaction that undoes the debit","Deleting the debit row from the ledger","Waiting for end-of-day processing to drop it"],"correct":1,"explanation":"A compensating transaction is a new transaction that undoes the effect of an earlier one, used when the original can't simply be deleted."},
    {"topic":"transaction-exceptions-and-dispute-management","section":"Practical: the missing transfer","question":"A customer reports a transfer debited but not received. What should you check first, before any action?","options":["Status, ledger, rail records and settlement","Only the customer's statement, then refund","Only the recipient's bank, since that's where it stops","Nothing; resend it, then investigate later"],"correct":0,"explanation":"The practical investigation checks the transaction status, ledger entries, payment rail records and settlement, then decides whether to wait, trace, reverse or refund."},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Practical: review synthetic transactions","question":"Which pattern in this account needs investigation?","options":["None; no single deposit reached the threshold","Sudden large international transfers","Structuring: repeated deposits just under the threshold","Rapid in-and-out movement of the same funds"],"correct":2,"explanation":"Four deposits sit just under the $10,000 threshold across branches: the lesson's structuring pattern. Staying below the threshold each time is the warning sign, not a reason to clear it.","code":"Account 66120 - cash deposits, one week\n  Reporting threshold for cash deposits: $10,000\n  Mon  branch A   $9,800\n  Tue  branch C   $9,900\n  Wed  branch A   $9,750\n  Thu  branch B   $9,950\n  Fri  branch A   $2,000\n  Week total     $41,400\n  Customer profile: part-time retail worker"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Practical: review synthetic transactions","question":"Which pattern do these movements show?","options":["Structuring under a cash reporting threshold","A normal salary credit followed by bill payments","Card fraud on the customer's debit card","Rapid in-and-out movement, inconsistent with the profile"],"correct":3,"explanation":"$48,000 arrives and $47,400 leaves within an hour, far above the usual $3,000 a month. Rapid in-and-out movement and activity inconsistent with the profile both need investigation.","code":"Account 70815 - 14 June\n  09:02  IN   $48,000.00  from unknown company, overseas\n  09:40  OUT  $15,800.00  to account in country X\n  09:41  OUT  $15,900.00  to account in country Y\n  09:43  OUT  $15,700.00  to account in country Z\n  End-of-day balance: $600.00\n  Profile: personal current account, usual monthly\n           turnover about $3,000"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Types of financial risk","question":"Which row assigns the wrong risk type?","options":["Row 1","Row 2","Row 3","Row 4"],"correct":3,"explanation":"A failed system or process is operational risk. Settlement risk is one party paying but not receiving what it's owed, as in row 5.","code":"Risk register - Q2 incidents\n  No Event                                            Risk type\n  1  Corporate borrower stops repaying its loan       Credit\n  2  JMD weakens, losses on USD positions             Market\n  3  Withdrawals spike, not enough cash to meet them  Liquidity\n  4  Nightly batch crash posts interest twice         Settlement\n  5  Bank paid EUR leg, USD leg never received        Settlement\nTypes: credit, market, liquidity, operational, settlement"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Fraud typologies","question":"Which fraud type does this session log show?","options":["Authorized push payment scam","Account takeover","Identity fraud","Internal fraud by staff"],"correct":1,"explanation":"Someone gained control of a real customer's account, changed its contact details and moved money out: account takeover. The customer did not send the money themselves.","code":"Online banking - customer 30018 (normally logs in from Kingston)\n  02:11  Login, unknown device, unusual country\n  02:12  Password changed\n  02:13  Email and phone number changed\n  02:15  Payee added for the first time: \"J Smith\"\n  02:16  Transfer $4,900 to \"J Smith\"\n  09:30  Customer calls: \"I can't log in\"\n  Customer: \"I didn't make that transfer\""},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Fraud typologies","question":"Which fraud type is this case?","options":["Authorized push payment scam","Account takeover by an outsider","Identity fraud with fake documents","Card fraud on a cloned card"],"correct":0,"explanation":"The customer was tricked into sending the money herself from her own device: an authorized push payment scam. Nobody else took control of the account.","code":"Case FR-2290\n  Caller claimed to be from the bank's \"security team\".\n  Told customer her savings were \"at risk\".\n  Customer logged in on her own phone, usual device.\n  Customer added a \"safe account\" payee and sent $12,000.\n  Login, device and location all normal.\n  Customer reports it the next day.\n  Payee account: opened last week at another bank"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Know your customer and anti-money laundering","question":"Onboarding results are below. Which customer needs enhanced due diligence?","options":["C1","C2","C3","C4"],"correct":2,"explanation":"PEPs, public officials and their associates, need extra scrutiny. Enhanced due diligence applies to higher-risk customers like C3.","code":"Onboarding queue\n  C1  Individual, ID verified, salaried teacher          low risk\n  C2  Small bakery, owners verified (KYB complete)      low risk\n  C3  Individual, ID verified, deputy minister           PEP: yes\n  C4  Individual, ID verified, student                  low risk\n\nRule: higher-risk customers get enhanced due diligence\nSanctions screening: no matches for C1-C4"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Know your customer and anti-money laundering","question":"This business onboarding checklist is incomplete. What is missing?","options":["KYB of the business's owners","KYC of the company's customers","A suspicious activity report for the company","A PCI DSS assessment of the company"],"correct":0,"explanation":"KYB means verifying a business and its owners. Opening the account without identifying and verifying the owners leaves the check incomplete.","code":"Business account onboarding - Blue Reef Trading Ltd\n  [x] Company registration documents checked\n  [x] Registered address confirmed\n  [x] Company name screened against sanctions lists\n  [ ] Owners and controllers identified and verified\n  [x] Expected activity recorded for monitoring\n\nStatus requested: OPEN ACCOUNT"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Monitoring and reporting","question":"The monitoring rule below runs on this list. Which transfers does it flag?","options":["C only","D only","C, D and E","C and D"],"correct":3,"explanation":"C is over $15,000. D is the 4th transfer to first-time payees within 24 hours of A (Mon 10:00 to Tue 08:00 is 22 hours). E is on Wednesday, with only D in the 24 hours before it.","code":"Rule M-07: flag any single transfer over $15,000\n           OR a 4th transfer to first-time payees within 24 hours\nCustomer 5512 - transfers to first-time payees\n  A  Mon 10:00  $3,000\n  B  Mon 13:00  $2,500\n  C  Mon 18:00  $16,000\n  D  Tue 08:00  $1,200\n  E  Wed 12:00  $900"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Monitoring and reporting","question":"An analyst confirms the activity is suspicious. What does the bank do next?","options":["Close the alert, as the money already left","File a suspicious activity report with the authority","Add the customer to the PEP list","Include it only in the next regular regulatory report"],"correct":1,"explanation":"When activity looks suspicious, the bank files a suspicious activity report with the relevant authority. Regular regulatory reports are a separate obligation.","code":"Alert AL-8830 - review notes\n  Trigger     : rapid in-and-out, $90,000 in two days\n  Profile     : dormant savings account, no income recorded\n  Explanation : customer gave no reason for the funds\n  Analyst     : \"activity looks suspicious\"\n  Decision    : ?\nOptions under review: close alert, ask marketing, file report\nNext step = ?"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Data protection and audit","question":"An auditor reviews this log. What is the main weakness?","options":["No user is recorded, so actions can't be proven","Timestamps should be in local time","The log is kept far too long for privacy laws","Limit changes should not be logged at all"],"correct":0,"explanation":"Audit trails record who did what and when, so actions can be reviewed and proven. Without the user, the log can't show who removed the fraud hold.","code":"Admin action log - limits service\n  timestamp            action                     user\n  2026-05-02 10:14:03  raised daily limit to 50k   -\n  2026-05-02 10:15:41  removed fraud hold          -\n  2026-05-02 10:16:12  approved payee change       -\n  2026-05-02 10:20:55  exported customer list      -\nLog retention: 7 years\nReviewer: \"who removed the fraud hold?\""},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Data protection and audit","question":"Which line in this service's logging breaks the card data standard?","options":["L1","L2","L3","L5"],"correct":2,"explanation":"PCI DSS is the security standard for anyone handling card data; writing the full card number into a log exposes it. A token (L2) is useless if stolen.","code":"checkout-service log sample\n  L1  order=5512 amount=64.20 currency=USD\n  L2  card_token=tok_9f3a7c21e0b44d18\n  L3  card_number=4111111111111111 exp=09/27\n  L4  issuer_response=APPROVED\n  L5  user=svc-checkout time=10:02:11\n\nStandard in scope: PCI DSS"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Why should you know this?","question":"A developer is building the deposit rule from the lesson's use case. Which design is right?","options":["Option A","Option B","Option C","Option D"],"correct":1,"explanation":"The use case is a large cash deposit triggering a compliance review through a rule the engineer built. Monitoring flags unusual activity for people to review.","code":"Spec draft - cash deposit monitoring\n  Goal   : flag unusually large cash deposits for compliance review\n  Input  : every cash deposit, with customer profile\n  Output : alert to compliance team\n  Option A: block the account automatically, no review\n  Option B: flag the deposit and route it for compliance review\n  Option C: log the deposit and never alert anyone\n  Option D: ask the customer to self-report large deposits"},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Types of financial risk","question":"Which statement about settlement risk is correct?","options":["It is the risk that borrowers don't repay their loans","It is the risk of prices or exchange rates moving","It is one party paying but not receiving what it's owed","It is any loss from a failed system or process"],"correct":2,"explanation":"Settlement risk is one party paying but not receiving what it's owed. The others are credit, market and operational risk."},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Fraud typologies","question":"How does fraud detection usually spot account takeover or card fraud?","options":["By blocking every transaction above a fixed amount","By checking the customer's ID at each payment","By waiting for the customer to complain","By looking for patterns unlike the customer's normal behaviour"],"correct":3,"explanation":"Detection looks for patterns that differ from a customer's normal behaviour, such as a new device, location or payee followed by a transfer."},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Know your customer and anti-money laundering","question":"Which statement about KYC, AML and sanctions is false?","options":["KYC verifies who an individual customer is","Sanctions screening is done once, only at account opening","AML aims to stop disguising the source of illegal money","Sanctions screening checks against government lists"],"correct":1,"explanation":"Sanctions screening checks customers and payments against government sanctions lists; cross-border payments are screened before they're sent, not only at onboarding."},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Know your customer and anti-money laundering","question":"A charity account sends small, legally earned donations to a group on a terrorism list. Which control area mainly targets this?","options":["CTF, since it prevents funds reaching terrorism","AML, since it covers disguising illegal money","KYB, since the charity is an organisation","PCI DSS, since donations may be paid by card"],"correct":0,"explanation":"The money isn't from crime, so this isn't about disguising an illegal source (AML). CTF exists to prevent funds reaching terrorism, using screening and monitoring."},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Types of financial risk","question":"A bank holds enough assets but can't turn them into cash quickly enough to pay depositors today. Which risk is this?","options":["Liquidity risk","Credit risk","Market risk","Operational risk"],"correct":0,"explanation":"Liquidity risk is not having enough cash to meet obligations. The assets may be sound, but the bank can't pay what is due now."},
    {"topic":"financial-risk-fraud-and-regulatory-compliance","section":"Fraud typologies","question":"An employee in operations quietly moves small amounts from dormant accounts to a friend. Which fraud type is it?","options":["Account takeover","Identity fraud","Authorized push payment scam","Internal fraud"],"correct":3,"explanation":"Internal fraud is fraud by staff. Account takeover and identity fraud involve outsiders using real or fake customer identities."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
