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
      "options": ["The wrong rail can make it slow, costly or unfit", "All rails are identical apart from their names", "Rails only affect the product's branding", "It doesn't matter which rail is chosen"],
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
      "options": ["An ACH batch file sent nightly", "Paper cheques sent by post", "A monthly batch settlement run", "An instant payment system"],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "On-us and off-us",
      "question": "What is an on-us transaction?",
      "options": ["A payment between two different countries", "A chargeback raised on a card purchase", "A transfer sent to another bank", "A move between two accounts at one bank"],
      "correct": 3,
      "explanation": "On-us."
    },
    {
      "section": "On-us and off-us",
      "question": "What must an off-us transaction do that an on-us one doesn't?",
      "options": ["Skip all of the usual checks", "Avoid being recorded in the ledger", "Go over a rail and be cleared and settled", "Be cancelled before it's settled"],
      "correct": 2,
      "explanation": "Off-us."
    },
    {
      "section": "On-us and off-us",
      "question": "Why can a bank process an on-us payment internally?",
      "options": ["It sends it over a card network", "The central bank processes it", "Both accounts are on its own books", "It skips posting to the ledger"],
      "correct": 2,
      "explanation": "Internal."
    },
    {
      "section": "The main payment rails",
      "question": "What is a payment rail?",
      "options": ["A type of bank account used for payments", "A loan product for payment companies", "The network and rules that move money", "A card design used for payments"],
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
      "options": ["Start payments over cards, transfers or balances", "Settle payments in central bank money", "Replace the bank's ledger entirely", "Issue currency for their own users"],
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
      "options": ["Processing each payment instantly, one by one", "Gathering payments and processing them at set times", "Processing only cash deposits at branches", "Never processing payments until requested"],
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
      "options": ["Settling only the net difference", "Settling once a year in one batch", "Settling each payment on its own, in full", "Never settling the payments at all"],
      "correct": 2,
      "explanation": "Gross."
    },
    {
      "section": "Gross versus net settlement",
      "question": "What is net settlement?",
      "options": ["Settling each payment on its own, in full", "Settling every payment in cash", "Offsetting obligations and settling the difference", "Skipping settlement for small amounts"],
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
      "options": ["$100 from A to B, and $70 from B to A", "Only the $30 difference, from A to B", "Nothing, since the amounts cancel out", "$170 from A to B in one payment"],
      "correct": 0,
      "explanation": "Gross."
    },
    {
      "section": "Cut-off times and business days",
      "question": "What happens to a payment submitted after the rail's cut-off time?",
      "options": ["It's processed the next business day", "It's rejected and never processed", "It's processed instantly anyway", "It's refunded to the sender"],
      "correct": 0,
      "explanation": "Cut-off."
    },
    {
      "section": "Cut-off times and business days",
      "question": "Which days are usually not business days?",
      "options": ["Weekends and public holidays", "Mondays, after the weekend", "Fridays, before the weekend", "None — every day is one"],
      "correct": 0,
      "explanation": "Business days."
    },
    {
      "section": "Cut-off times and business days",
      "question": "What should products show customers about delivery?",
      "options": ["Always \"instant\", whatever the rail", "Nothing about delivery at all", "Realistic dates allowing for cut-offs", "Random dates within the week"],
      "correct": 2,
      "explanation": "Expectations."
    },
    {
      "section": "Cut-off times and business days",
      "question": "A batch payment is sent at 6 pm Friday after a 5 pm cut-off. When is it likely processed?",
      "options": ["Friday at 6 pm, straight away", "The next business day, Monday", "Saturday morning, in a batch", "Never — it's rejected outright"],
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
      "options": ["A one-off wire transfer each month", "An RTGS payment every month", "Cash paid at the branch each month", "A recurring pull payment, e.g. direct debit"],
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
      "options": ["The colour of each rail's logo", "The number of staff each rail employs", "The office location of each rail", "Speed, cost, limits, settlement, availability"],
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
      "options": ["Yes — always, for every payment", "Only on weekends, when it's closed", "Only via SWIFT, between branches", "No — it can be processed on-us"],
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
      "options": ["An RTGS system", "An ACH batch", "The SWIFT network", "A card network"],
      "correct": 3,
      "explanation": "Card network."
    },
    {
      "section": "Cut-off times and business days",
      "question": "Why do cut-off times exist?",
      "options": ["Rails process in set windows and cycles", "To annoy customers into paying higher fees", "For marketing of premium, faster services", "They don't actually exist any more today"],
      "correct": 0,
      "explanation": "Processing windows."
    },
    {
      "section": "The main payment rails",
      "question": "Instant payments differ from ACH mainly because they are:",
      "options": ["Batch only, like ACH files", "Processed in real time, often 24/7", "Paper-based, using cheques", "Only usable for card payments"],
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
