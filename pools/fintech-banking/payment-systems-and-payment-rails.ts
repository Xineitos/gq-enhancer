import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "payment-systems-and-payment-rails",
  "idPrefix": "fin.rails",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why does choosing the right payment rail matter?",
      "options": [
        "The wrong rail makes a product slow, expensive or unable to meet customer needs",
        "All rails are identical",
        "Rails only affect branding",
        "It doesn't matter"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Payroll for 2,000 employees, cheaply, by Friday. Which kind of rail fits?",
      "options": [
        "RTGS for every payment",
        "Card network",
        "Cash",
        "A batch rail such as ACH"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A peer-to-peer app needs money to arrive in seconds. Which rail fits?",
      "options": [
        "ACH batch",
        "Paper cheques",
        "Monthly batch",
        "An instant payment system"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "On-us and off-us",
      "question": "What is an on-us transaction?",
      "options": [
        "A payment between two countries",
        "A card chargeback",
        "A transfer to another bank",
        "Money moving between two accounts at the same bank"
      ],
      "correct": 3,
      "explanation": "On-us."
    },
    {
      "section": "On-us and off-us",
      "question": "What must an off-us transaction do that an on-us one doesn't?",
      "options": [
        "Skip all checks",
        "Avoid the ledger",
        "Travel over a payment rail and be cleared and settled between institutions",
        "Be cancelled"
      ],
      "correct": 2,
      "explanation": "Off-us."
    },
    {
      "section": "On-us and off-us",
      "question": "Why can a bank process an on-us payment internally?",
      "options": [
        "It uses a card network",
        "The central bank does it",
        "Both accounts are on its own books",
        "It skips posting"
      ],
      "correct": 2,
      "explanation": "Internal."
    },
    {
      "section": "The main payment rails",
      "question": "What is a payment rail?",
      "options": [
        "A type of bank account",
        "A loan product",
        "The network and rules that move money between institutions",
        "A card design"
      ],
      "correct": 2,
      "explanation": "Definition."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail handles batches of many lower-value payments like payroll, usually settled net?",
      "options": [
        "RTGS",
        "Card network",
        "ACH",
        "SWIFT"
      ],
      "correct": 2,
      "explanation": "ACH."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail settles high-value payments individually and immediately in central bank money?",
      "options": [
        "RTGS",
        "ACH",
        "Card network",
        "Digital wallet"
      ],
      "correct": 0,
      "explanation": "RTGS."
    },
    {
      "section": "The main payment rails",
      "question": "What does RTGS stand for?",
      "options": [
        "Real-time gross settlement",
        "Retail transfer gateway system",
        "Rapid token generation service",
        "Regional trade guarantee scheme"
      ],
      "correct": 0,
      "explanation": "RTGS."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail is often used for high-value or international transfers processed individually?",
      "options": [
        "ACH batches",
        "Prepaid cards",
        "Loyalty points",
        "Wires"
      ],
      "correct": 3,
      "explanation": "Wires."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail moves funds to the recipient in seconds, often around the clock?",
      "options": [
        "ACH",
        "Cheques",
        "Monthly batch",
        "Instant payments"
      ],
      "correct": 3,
      "explanation": "Instant."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail routes card authorizations, clearing and settlement between issuers and acquirers?",
      "options": [
        "RTGS",
        "Card networks",
        "ACH",
        "SWIFT"
      ],
      "correct": 1,
      "explanation": "Cards."
    },
    {
      "section": "The main payment rails",
      "question": "What do mobile and digital wallets do?",
      "options": [
        "Initiate payments over cards, bank transfers or their own balances",
        "Settle in central bank money",
        "Replace the ledger",
        "Issue currency"
      ],
      "correct": 0,
      "explanation": "Wallets."
    },
    {
      "section": "The main payment rails",
      "question": "What does ACH stand for?",
      "options": [
        "Advanced card handling",
        "Account credit hold",
        "Automatic cash handover",
        "Automated clearing house"
      ],
      "correct": 3,
      "explanation": "ACH."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail gives finality payment by payment for large amounts?",
      "options": [
        "RTGS",
        "ACH",
        "Card network",
        "Batch file transfer"
      ],
      "correct": 0,
      "explanation": "Finality."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "What is batch processing?",
      "options": [
        "Processing each payment instantly",
        "Collecting many payments and processing them together at set times",
        "Processing only cash",
        "Never processing"
      ],
      "correct": 1,
      "explanation": "Batch."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "What is real-time processing?",
      "options": [
        "Processing once a day",
        "Handling each payment as it arrives",
        "Processing on paper",
        "Processing only on weekends"
      ],
      "correct": 1,
      "explanation": "Real-time."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "Which is more efficient but slower?",
      "options": [
        "Real-time processing",
        "Neither",
        "Both equally",
        "Batch processing"
      ],
      "correct": 3,
      "explanation": "Trade-off."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "A bank transfer initiated by the payer is which type?",
      "options": [
        "Pull",
        "Push",
        "Batch",
        "Gross"
      ],
      "correct": 1,
      "explanation": "Push."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "A direct debit collected by the payee is which type?",
      "options": [
        "Push",
        "On-us",
        "RTGS",
        "Pull"
      ],
      "correct": 3,
      "explanation": "Pull."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "An ACH debit is which type?",
      "options": [
        "Pull",
        "Push",
        "RTGS",
        "Wire"
      ],
      "correct": 0,
      "explanation": "Pull."
    },
    {
      "section": "Gross versus net settlement",
      "question": "What is gross settlement?",
      "options": [
        "Settling only the difference",
        "Settling once a year",
        "Settling each payment individually and in full",
        "Never settling"
      ],
      "correct": 2,
      "explanation": "Gross."
    },
    {
      "section": "Gross versus net settlement",
      "question": "What is net settlement?",
      "options": [
        "Settling each payment in full",
        "Settling in cash",
        "Offsetting obligations and settling only the difference",
        "Skipping settlement"
      ],
      "correct": 2,
      "explanation": "Net."
    },
    {
      "section": "Gross versus net settlement",
      "question": "Which settlement type needs more liquidity?",
      "options": [
        "Gross settlement",
        "Net settlement",
        "Neither",
        "Both the same"
      ],
      "correct": 0,
      "explanation": "Liquidity."
    },
    {
      "section": "Gross versus net settlement",
      "question": "Which settlement type carries more risk between payment and settlement?",
      "options": [
        "Net settlement",
        "Gross settlement",
        "Neither",
        "RTGS"
      ],
      "correct": 0,
      "explanation": "Delayed settlement."
    },
    {
      "section": "Gross versus net settlement",
      "question": "Bank A owes Bank B $100 and B owes A $70. Under net settlement, what moves?",
      "options": [
        "$30 from A to B",
        "$170",
        "$100 and $70 separately",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Net."
    },
    {
      "section": "Gross versus net settlement",
      "question": "Under gross settlement in the same scenario, what moves?",
      "options": [
        "$100 from A to B and $70 from B to A separately",
        "$30 only",
        "Nothing",
        "$170 from A"
      ],
      "correct": 0,
      "explanation": "Gross."
    },
    {
      "section": "Cut-off times and business days",
      "question": "What happens to a payment submitted after the rail's cut-off time?",
      "options": [
        "It's processed the next business day",
        "It's rejected forever",
        "It's processed instantly",
        "It's refunded"
      ],
      "correct": 0,
      "explanation": "Cut-off."
    },
    {
      "section": "Cut-off times and business days",
      "question": "Which days are usually not business days?",
      "options": [
        "Weekends and public holidays",
        "Mondays",
        "Fridays",
        "Every day is"
      ],
      "correct": 0,
      "explanation": "Business days."
    },
    {
      "section": "Cut-off times and business days",
      "question": "What should products show customers about delivery?",
      "options": [
        "Always 'instant'",
        "Nothing",
        "Realistic delivery dates that account for cut-offs and holidays",
        "Random dates"
      ],
      "correct": 2,
      "explanation": "Expectations."
    },
    {
      "section": "Cut-off times and business days",
      "question": "A batch payment is sent at 6 pm Friday after a 5 pm cut-off. When is it likely processed?",
      "options": [
        "Friday at 6 pm",
        "The next business day, Monday",
        "Saturday",
        "Never"
      ],
      "correct": 1,
      "explanation": "Next business day."
    },
    {
      "section": "Practical: choose the right rail",
      "question": "Which rail fits monthly payroll best?",
      "options": [
        "RTGS for each employee",
        "Card network",
        "Cash",
        "ACH or another batch rail"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: choose the right rail",
      "question": "Which rail fits an urgent same-day property payment?",
      "options": [
        "RTGS or a wire",
        "ACH batch next week",
        "Prepaid card",
        "Cheque by post"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: choose the right rail",
      "question": "Which rail fits splitting a dinner bill with a friend instantly?",
      "options": [
        "RTGS",
        "Monthly ACH batch",
        "International wire",
        "An instant payment system"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: choose the right rail",
      "question": "Which payment fits a monthly gym membership?",
      "options": [
        "A one-off wire each month",
        "RTGS",
        "Cash at the branch",
        "A recurring pull payment such as a direct debit or card on file"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: choose the right rail",
      "question": "Which rail fits paying an overseas supplier?",
      "options": [
        "Domestic ACH",
        "Local instant payments only",
        "Prepaid card",
        "An international wire"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: choose the right rail",
      "question": "Which factors do you compare rails on in the practical?",
      "options": [
        "Logo colour",
        "Number of staff",
        "Office location",
        "Speed, cost, value limits, settlement type and availability"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail is cheapest per payment for large volumes of low-value payments?",
      "options": [
        "RTGS",
        "International wire",
        "ACH",
        "Card network"
      ],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "section": "On-us and off-us",
      "question": "A customer pays another customer of the same bank. Does it need to go over ACH?",
      "options": [
        "Yes, always",
        "Only on weekends",
        "Only via SWIFT",
        "No, it can be processed on-us"
      ],
      "correct": 3,
      "explanation": "On-us."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "Which is riskier for unauthorized collection and needs a mandate?",
      "options": [
        "Push payments",
        "On-us transfers",
        "Gross settlement",
        "Pull payments"
      ],
      "correct": 3,
      "explanation": "Authority."
    },
    {
      "section": "Gross versus net settlement",
      "question": "RTGS uses which settlement type?",
      "options": [
        "Net",
        "Neither",
        "Gross",
        "Batch net"
      ],
      "correct": 2,
      "explanation": "RTGS = gross."
    },
    {
      "section": "Gross versus net settlement",
      "question": "ACH typically uses which settlement type?",
      "options": [
        "Net",
        "Gross",
        "Neither",
        "Real-time gross"
      ],
      "correct": 0,
      "explanation": "ACH net."
    },
    {
      "section": "The main payment rails",
      "question": "Which rail would a card-present purchase at a shop travel over?",
      "options": [
        "RTGS",
        "ACH",
        "SWIFT",
        "A card network"
      ],
      "correct": 3,
      "explanation": "Card network."
    },
    {
      "section": "Cut-off times and business days",
      "question": "Why do cut-off times exist?",
      "options": [
        "Rails process in set windows and settlement cycles",
        "To annoy customers",
        "For marketing",
        "They don't exist"
      ],
      "correct": 0,
      "explanation": "Processing windows."
    },
    {
      "section": "The main payment rails",
      "question": "Instant payments differ from ACH mainly because they are:",
      "options": [
        "Batch only",
        "Processed in real time, often 24/7",
        "Paper based",
        "Only for cards"
      ],
      "correct": 1,
      "explanation": "Instant."
    },
    {
      "section": "Why should you know this?",
      "question": "A large same-day property payment needs finality. Which rails fit?",
      "options": [
        "RTGS or a wire",
        "ACH batch",
        "Prepaid card",
        "Loyalty points"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Batch versus real-time, push versus pull",
      "question": "Payroll paid by the employer is push or pull?",
      "options": [
        "Push",
        "Pull",
        "Neither",
        "Both"
      ],
      "correct": 0,
      "explanation": "Employer pushes."
    },
    {
      "section": "On-us and off-us",
      "question": "Which transaction needs interbank clearing and settlement?",
      "options": [
        "On-us",
        "Off-us",
        "Balance inquiry",
        "PIN change"
      ],
      "correct": 1,
      "explanation": "Off-us."
    },
    {
      "section": "Gross versus net settlement",
      "question": "What is the advantage of net settlement?",
      "options": [
        "It's always faster",
        "It needs less liquidity",
        "It removes all risk",
        "It needs no clearing"
      ],
      "correct": 1,
      "explanation": "Liquidity saving."
    }
  ]
};
