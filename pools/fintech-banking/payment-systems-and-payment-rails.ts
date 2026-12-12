import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "payment-systems-and-payment-rails",
  "idPrefix": "fin.rails",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which kind of rail does the lesson pick for this product spec?","options":["A batch rail such as ACH, run ahead of Friday","RTGS, settling each salary individually in full","An instant payment system for every salary","A card network push to each employee's card"],"correct":0,"explanation":"Many lower-value payments, a known deadline and low cost point to batch processing such as ACH, which is efficient but slower.","code":"Product spec: PAY-OUT feature\n  Payees per run      : 2,000 employees\n  Typical amount      : $1,800 each\n  Must arrive by      : Friday\n  Priority            : lowest cost per payment\n  Seconds-speed needed: no"},
    {"section":"Why should you know this?","question":"What is wrong with the proposed rail in this ticket?","options":["ACH can only be used for pull payments like direct debits","ACH would settle it gross, so it needs far too much liquidity","A batch, net-settled rail won't give same-day finality per payment","ACH is only for on-us payments between accounts at one bank"],"correct":2,"explanation":"ACH batches lower-value payments and usually settles net, later. A large payment that must be final the same day needs RTGS or a wire.","code":"Ticket #4471   Property purchase\n  Amount        : $850,000\n  Deadline      : completion today, 15:00\n  Requirement   : payment must have finality once it is sent\n  Proposed rail : ACH (next batch window)"},
    {"section":"Why should you know this?","question":"A P2P app promises \"money arrives in seconds, even on a Sunday night\". Which rail feature makes that possible?","options":["RTGS settles net in batches, so it also runs at weekends","Instant payments run in real time, round the clock where supported","ACH processes each payment as it arrives, on any day","Card networks settle each payment in central bank money at once"],"correct":1,"explanation":"Instant payments reach the recipient in seconds, around the clock where supported. Batch rails such as ACH only process at set times on business days."},
    {"section":"On-us and off-us","question":"This report is from Island Bank. Which transactions must travel over a payment rail?","options":["T1 and T3, because they stay at Island Bank","T2 only, because it is the only outgoing payment","All four, because every payment needs a rail","T2 and T4, because each involves another bank"],"correct":3,"explanation":"Off-us transactions involve a different bank, whatever the direction, so T2 and T4 go over a rail. T1 and T3 are on-us and processed internally.","code":"Txn   From bank        To bank          Amount\nT1    Island Bank      Island Bank      $250\nT2    Island Bank      Harbour Bank     $600\nT3    Island Bank      Island Bank      $1,900\nT4    Harbour Bank     Island Bank      $75"},
    {"section":"On-us and off-us","question":"Why is there no clearing or interbank settlement step in this log?","options":["The amount is too small to need clearing between banks","It was a pull payment, so the payee's bank settles it later","Both accounts are at one bank, so it is on-us and done internally","The clearing step runs in the next batch, after this log ends"],"correct":2,"explanation":"An on-us transaction moves money between two accounts at the same bank, so the bank can process it internally with no interbank clearing or settlement.","code":"10:02:11  transfer acct 7781 -> acct 4410   $250\n10:02:11  7781 and 4410 are both held at Island Bank\n10:02:11  debit  acct 7781   $250\n10:02:11  credit acct 4410   $250\n10:02:12  status COMPLETE"},
    {"section":"On-us and off-us","question":"Why can't Island Bank simply post the credit to account 2201 itself?","options":["It is off-us: 2201 is at another bank, so it must be cleared and settled","Account 2201 is a savings account, so only a rail may credit it","Island Bank must wait for the payee to pull the funds instead","The amount is over the on-us limit, so it has to be sent by SWIFT"],"correct":0,"explanation":"Account 2201 is held at a different bank, so the payment is off-us: it travels over a rail and is cleared and settled between the two institutions.","code":"14:30:05  transfer acct 4410 -> acct 2201   $600\n14:30:05  acct 4410 held at Island Bank\n14:30:05  acct 2201 held at Harbour Bank\n14:30:05  debit acct 4410   $600\n14:30:06  submitted to payment rail   status SENT"},
    {"section":"On-us and off-us","question":"Which statement about on-us and off-us transactions is false?","options":["An on-us transaction moves money between two accounts at the same bank","An off-us transaction must be cleared and settled between institutions","A bank can process an on-us transaction internally on its own books","An off-us payment can be processed internally if both banks use one rail"],"correct":3,"explanation":"Off-us always means a different bank is involved, so the payment travels over a rail and is cleared and settled between institutions; only on-us payments are internal."},
    {"section":"On-us and off-us","question":"A customer moves money from savings to their own current account at the same bank. How is it classed?","options":["Off-us, because two account types are involved","On-us, so the bank can process it internally","Off-us, because it must be cleared over ACH","On-us, but it is still settled through RTGS"],"correct":1,"explanation":"Both accounts are at the same bank, so it is on-us and the bank processes it internally without a payment rail."},
    {"section":"The main payment rails","question":"Which mapping of rails A-D matches the lesson?","options":["A = ACH, B = RTGS, C = instant payments, D = card networks","A = RTGS, B = ACH, C = instant payments, D = card networks","A = ACH, B = instant payments, C = RTGS, D = card networks","A = ACH, B = RTGS, C = card networks, D = instant payments"],"correct":0,"explanation":"ACH batches lower-value payments settled net; RTGS settles high-value payments individually in central bank money; instant payments arrive in seconds; card networks route authorizations between issuers and acquirers.","code":"Rail  How it processes            Key feature\n A    batches of many payments    lower value, usually settled net\n B    each payment individually   high value, central bank money, finality\n C    each payment in real time   funds arrive in seconds, often 24/7\n D    authorizations + clearing   between issuers and acquirers"},
    {"section":"The main payment rails","question":"Which rail does this payment record describe?","options":["ACH, because large payments are batched","An instant payment system for retail users","RTGS (real-time gross settlement)","A card network clearing and settlement run"],"correct":2,"explanation":"High value, settled individually and immediately in central bank money with finality is the lesson's definition of RTGS.","code":"Payment record\n  amount       : 2,400,000.00\n  processing   : individually, immediately\n  settled in   : central bank money\n  finality     : yes, on settlement\n  batch id     : (none)"},
    {"section":"The main payment rails","question":"What does this wallet activity show about mobile and digital wallets?","options":["Wallets settle each payment in central bank money","Wallets start payments over cards, transfers or their own balance","Wallets are a separate rail that replaces cards and transfers","Wallets can only spend a balance loaded into the app itself"],"correct":1,"explanation":"Mobile and digital wallets are apps that initiate payments over cards, bank transfers or their own balances, as the four funding sources show.","code":"Wallet app activity (Maya)\n  09:10  Pay coffee shop    $4.50    funded by: linked debit card\n  12:30  Send to Jo         $20.00   funded by: bank transfer\n  18:45  Pay bus fare       $2.75    funded by: wallet balance\n  21:05  Pay online store   $31.00   funded by: linked credit card"},
    {"section":"The main payment rails","question":"How does the lesson describe wires?","options":["Batches of lower-value payments, usually settled net at day end","Pull payments that the payee collects under the payer's authority","Card messages routed between issuers and acquirers by a network","Electronic transfers, often high value or international, done individually"],"correct":3,"explanation":"Wires are electronic transfers, often high value or international, that are typically processed individually."},
    {"section":"The main payment rails","question":"Which statement about the main payment rails is false?","options":["ACH batches many lower-value payments that are usually settled net","RTGS settles high-value payments individually, with finality","ACH settles each payment individually and in full, as it arrives","Instant payment systems get funds to the recipient in seconds"],"correct":2,"explanation":"ACH is batch processing, usually settled net. Settling each payment individually and in full is gross settlement, as in RTGS."},
    {"section":"The main payment rails","question":"Which rail carries the messages marked ??? in this card purchase?","options":["A card network, such as Visa or Mastercard","ACH, which batches the card purchases each night","RTGS, which settles each card purchase immediately","The digital wallet app on the customer's phone"],"correct":0,"explanation":"Card networks route card authorizations, clearing and settlement between issuers and acquirers.","code":"Card purchase at Cafe Blue   $12.00\n  1. terminal -> acquirer          authorization request\n  2. acquirer -> ???               route towards the issuer\n  3. ???      -> issuer            authorization request\n  4. issuer   -> ??? -> acquirer   approved\n  5. later:   clearing and settlement via ???"},
    {"section":"The main payment rails","question":"Which rail does this payment timeline fit?","options":["An ACH batch, credited at the next set processing time","A monthly batch file of bill payments from a company","A card network clearing run between issuer and acquirer","An instant payment system running round the clock"],"correct":3,"explanation":"Funds reaching the payee in about a second, late on a Sunday, matches instant payments: real time, around the clock where supported. Batch rails wait for set times on business days.","code":"Sun 23:41:07.120  payment initiated by payer in app\nSun 23:41:07.480  accepted by sending bank\nSun 23:41:08.010  delivered to receiving bank\nSun 23:41:08.300  credited to payee's account\nSun 23:41:08.310  payee notified"},
    {"section":"The main payment rails","question":"Which two rails does the lesson describe as typically processing each payment individually?","options":["ACH and wires","RTGS and wires","ACH and RTGS","ACH and card networks"],"correct":1,"explanation":"RTGS settles high-value payments individually and wires are typically processed individually; ACH is batch processing."},
    {"section":"Batch versus real-time, push versus pull","question":"Which of these events are pull payments?","options":["E2 and E4, because the payee starts them with authority","E1, E2 and E4, because money leaves Kemi's account","E1 and E3, because a person started each of them","E2 only, because it is the only one with a mandate"],"correct":0,"explanation":"A pull payment is initiated by the payee with the payer's authority (E2, E4). E1 and E3 are push payments started by the payer, even though E1 also takes money out of Kemi's account.","code":"Events on Kemi's account\n  E1  Kemi sends $50 to her landlord from her banking app\n  E2  Her gym collects its $30 monthly fee (Kemi signed a mandate)\n  E3  Her employer pays her salary of $2,100\n  E4  The utility company debits $85 under Kemi's authority"},
    {"section":"Batch versus real-time, push versus pull","question":"When is this payment file processed?","options":["Tuesday 14:05, as soon as it arrives","Tuesday 15:00, with window 2","Tuesday 18:00, with window 3","Wednesday 11:00, with window 1"],"correct":2,"explanation":"Batch processing collects payments and processes them together at set times. 14:05 misses window 2, so the file joins window 3 and is processed at 18:00 the same day.","code":"ACH batch windows (business days)\n  Window 1   closes 10:00   processed 11:00\n  Window 2   closes 14:00   processed 15:00\n  Window 3   closes 17:00   processed 18:00\nPayment file received: Tuesday 14:05"},
    {"section":"Batch versus real-time, push versus pull","question":"How should systems X and Y in this trace be described?","options":["X is batch and Y is real-time","X is real-time and Y is batch","Both are real-time systems","X is a push and Y is a pull"],"correct":1,"explanation":"Real-time processing handles each payment as it arrives (X). Batch processing collects payments and processes them together at a set time (Y).","code":"System X: 09:00 payment A arrives -> 09:00 processed\n          09:07 payment B arrives -> 09:07 processed\nSystem Y: 09:00 payment A arrives -> waiting\n          09:07 payment B arrives -> waiting\n          12:00 payments A and B processed together"},
    {"section":"Batch versus real-time, push versus pull","question":"A utility company must process 30,000 bill payments and none are urgent. Why does a batch suit it?","options":["Batch processing makes each payment arrive within seconds","Batch processing settles each payment individually and in full","Batch processing lets the payer start each payment from an app","Batch processing is efficient for many payments, though slower"],"correct":3,"explanation":"Batch processing collects many payments and processes them together at set times, which is efficient but slower. That fits a large, non-urgent volume."},
    {"section":"Batch versus real-time, push versus pull","question":"Who initiates a pull payment?","options":["The payer, from their own banking app","The payee, with no authority from the payer","The payee, with the payer's authority","The payer's bank, at the rail's cut-off"],"correct":2,"explanation":"A pull payment, such as a direct debit or ACH debit, is initiated by the payee with the payer's authority."},
    {"section":"Batch versus real-time, push versus pull","question":"Which statement about batch, real-time, push and pull is false?","options":["Real-time processing holds payments and runs them together at set times","A bank transfer that the payer starts is a push payment","A direct debit is a pull payment started by the payee","Batch processing is efficient but slower than real-time processing"],"correct":0,"explanation":"Holding payments and processing them together at set times is batch processing. Real-time processing handles each payment as it arrives."},
    {"section":"Gross versus net settlement","question":"Under net settlement at the end of the period, what moves?","options":["$200 from Bank A to Bank B","$550 from Bank A to Bank B","$1,300 in four separate payments","$200 from Bank B to Bank A"],"correct":3,"explanation":"A owes B 400 + 150 = 550 and B owes A 250 + 500 = 750. Net settlement pays only the difference, so B pays A $200.","code":"Payments exchanged during the day\n  Bank A -> Bank B   $400\n  Bank B -> Bank A   $250\n  Bank A -> Bank B   $150\n  Bank B -> Bank A   $500"},
    {"section":"Gross versus net settlement","question":"Under gross settlement, how do these payments settle?","options":["One payment of $100 from Bank A to Bank B","Four separate payments, $300 in total","Two payments: $200 A to B and $100 B to A","Four separate payments, $100 in total"],"correct":1,"explanation":"Gross settlement settles each payment individually and in full: four payments totalling 120 + 80 + 60 + 40 = $300. Only net settlement would reduce it to $100.","code":"Payments exchanged during the day\n  Bank A -> Bank B   $120\n  Bank A -> Bank B   $80\n  Bank B -> Bank A   $60\n  Bank B -> Bank A   $40"},
    {"section":"Gross versus net settlement","question":"With net settlement across these three banks, what is Bank A's position?","options":["Bank A pays $250","Bank A receives $250","Bank A pays $350","Bank A pays $50"],"correct":0,"explanation":"Bank A sends 300 + 50 = 350 and receives 100, so its net position is to pay $250 (B receives $100 net and C receives $150 net).","code":"Payments exchanged during the period\n  Bank A -> Bank B   $300\n  Bank B -> Bank C   $200\n  Bank C -> Bank A   $100\n  Bank A -> Bank C   $50"},
    {"section":"Gross versus net settlement","question":"Bank C has no extra funds today. Which settlement type lets it complete this day's payments?","options":["Gross: each payment is final on its own, so it needs less cash","Gross: the $300 payment and the $280 payment cancel out","Net: only the $20 difference must be paid at settlement","Net: Bank C must first pay the full $300 at 09:00"],"correct":2,"explanation":"Under gross settlement the $300 must be paid in full at 09:00 with only $100 available. Net settlement offsets the two and settles the $20 difference, which is why it needs less liquidity.","code":"Bank C settlement account balance:   $100\nCredit available from other sources: none\nOutgoing: $300 to Bank D, due 09:00\nIncoming: $280 from Bank D, due 16:00\nSettlement options: gross (RTGS) or net (end of day)"},
    {"section":"Gross versus net settlement","question":"Why does the lesson call gross settlement safer?","options":["It settles only the difference, so less money is at risk","Each payment is final on its own as soon as it settles","It waits until the end of the period, so errors can be fixed","It needs less liquidity, so banks are less likely to run short"],"correct":1,"explanation":"Gross settlement settles each payment individually and in full, so each one is final on its own. The trade-off is that it needs more liquidity."},
    {"section":"Gross versus net settlement","question":"Under net settlement, a bank fails before the end-of-period settlement. Why is this the risk the lesson warns about?","options":["Net settlement needs more liquidity, so the failing bank had too little cash","Each payment was already final, so nothing can be recovered from the failing bank","Net settlement skips clearing, so no one knows what the failing bank owed","Payments made in the period are not settled until later, so they are exposed in between"],"correct":3,"explanation":"Net settlement adds up obligations over a period and settles later, so there is more risk between the payments and settlement. Gross settlement avoids this because each payment is final on its own."},
    {"section":"Cut-off times and business days","question":"When is this payment processed?","options":["Fri 1 Aug, as it was sent the same day","Sat 2 Aug, the next calendar day","Tue 5 Aug, the next business day","Mon 4 Aug, the first weekday after"],"correct":2,"explanation":"16:20 is after the 16:00 cut-off, so it goes to the next business day. Saturday and Sunday are not business days and Monday 4 Aug is a public holiday, so that is Tuesday 5 Aug.","code":"Rail: domestic batch   cut-off 16:00   business days Mon-Fri\nHoliday calendar: Mon 4 Aug (public holiday)\nBusiness days: Mon-Fri, excluding public holidays\nPayment submitted: Fri 1 Aug at 16:20\nCustomer asked: \"When will it be processed?\""},
    {"section":"Cut-off times and business days","question":"What is wrong with this checkout screen?","options":["Saturday is not a business day, so it won't be processed until Monday","Nothing: batch rails also process on Saturdays before 15:00","It should say tomorrow, since Sunday is the next business day","The cut-off has passed, so the payment will be rejected outright"],"correct":0,"explanation":"Weekends are usually not business days, so a batch payment submitted on Saturday is processed on the next business day. Products must show realistic delivery dates.","code":"Checkout screen   (Saturday 11:00)\n  Transfer   : $300 to Harbour Bank via batch rail\n  Rail hours : Mon-Fri, cut-off 15:00\n  Business   : Mon-Fri only, no weekend runs\n  Message    : \"Your money arrives today\""},
    {"section":"Cut-off times and business days","question":"The rail's cut-off is 15:00 on Wednesday. Which payments are processed on Wednesday?","options":["P1, P2 and P3, the ones sent around or before 15:00","P3 only, since it was the first one of the day","All four, since they were all submitted on Wednesday","P1 and P3, the ones submitted before the cut-off"],"correct":3,"explanation":"Payments submitted after the cut-off go to the next business day. P2 (15:00:30) and P4 (17:45) are after 15:00, so only P1 and P3 are processed on Wednesday.","code":"Cut-off 15:00, Wednesday\n  P1   submitted Wed 14:58\n  P2   submitted Wed 15:00:30\n  P3   submitted Wed 09:12\n  P4   submitted Wed 17:45"},
    {"section":"Cut-off times and business days","question":"A customer sends one payment by instant payment and one by ACH at 22:00 on a Sunday. Why may only one arrive that night?","options":["ACH is a pull rail, so it has to wait for the payee to collect the funds","Instant systems run around the clock where supported; ACH waits for business days","Instant payments settle net, so they don't depend on business days","Both rails close at weekends, but instant payments skip the cut-off check"],"correct":1,"explanation":"Many rails, such as batch ACH, only process during set hours on business days. Instant payment systems work around the clock where supported."},
    {"section":"Cut-off times and business days","question":"Which situation does the lesson say payment products must handle?","options":["Payments that cross a cut-off time or a holiday","Payments that are sent in a foreign currency","Payments that are disputed by the cardholder","Payments that are made between two of one bank's accounts"],"correct":0,"explanation":"Products must show realistic delivery dates and handle payments that cross a cut-off or a holiday."},
    {"section":"Cut-off times and business days","question":"When is this payment processed?","options":["Fri 25 Dec","Mon 28 Dec","Tue 29 Dec","Thu 24 Dec"],"correct":2,"explanation":"18:10 is after the 17:00 cut-off, so it waits for the next business day. Friday and Monday are holidays and the weekend isn't a business day, so the next one is Tuesday 29 Dec.","code":"Rail cut-off: 17:00, business days Mon-Fri\nThu 24 Dec   payment submitted at 18:10\nFri 25 Dec   public holiday\nSat 26 Dec, Sun 27 Dec   weekend\nMon 28 Dec   public holiday"},
    {"section":"Practical: choose the right rail","question":"In this practical answer sheet, which rail choice is wrong?","options":["1, because payroll needs RTGS","3, because it needs an instant payment","2, because property needs ACH","4, because a gym must use a push payment"],"correct":1,"explanation":"Splitting a bill right now needs money to arrive in seconds, so an instant payment system fits. ACH is batch processing and slower.","code":"Scenario                          Chosen rail\n1  Monthly payroll                ACH batch\n2  Urgent same-day property       RTGS\n3  Split a dinner bill right now  ACH batch\n4  Monthly gym membership         Direct debit (pull)\n5  Pay an overseas supplier       International wire"},
    {"section":"Practical: choose the right rail","question":"Payroll is 2,000 payments of $1,800, due in two business days. What do the fees total on the cheapest suitable rail?","options":["$1,000 on instant payments","$30,000 on RTGS","$0.20 on ACH, as one batch","$400 on ACH"],"correct":3,"explanation":"ACH arrives in time, allows $1,800 per payment and is cheapest: 2,000 x $0.20 = $400. Instant would be 2,000 x $0.50 = $1,000 and RTGS 2,000 x $15 = $30,000.","code":"Rail comparison (fees are per payment)\nRail     Speed       Fee/payment  Max value  Settlement   Open\nACH      next day    $0.20        $25,000    net          Mon-Fri\nRTGS     immediate   $15.00       none       gross        Mon-Fri 08-17\nInstant  seconds     $0.50        $10,000    per payment  24/7"},
    {"section":"Practical: choose the right rail","question":"On Tuesday at 11:00 a $900,000 property payment must be final today. Which rail fits this table?","options":["ACH, because it is the cheapest per payment","Instant, because it is the fastest of the three","RTGS, because it is immediate, gross and has no cap","Instant, because it is open around the clock"],"correct":2,"explanation":"The amount is over the ACH and instant limits, and ACH is next day anyway. RTGS is open, immediate and settles gross with finality, so it fits.","code":"Rail comparison (fees are per payment)\nRail     Speed       Fee/payment  Max value  Settlement   Open\nACH      next day    $0.20        $25,000    net          Mon-Fri\nRTGS     immediate   $15.00       none       gross        Mon-Fri 08-17\nInstant  seconds     $0.50        $10,000    per payment  24/7"},
    {"section":"Practical: choose the right rail","question":"On Saturday night you split a $45 dinner bill with a friend. Which rail and fee does this table give?","options":["Instant, for $0.50","ACH, for $0.20","RTGS, for $15.00","Instant, for $0.20"],"correct":0,"explanation":"Only the instant rail is open on Saturday night and it arrives in seconds; the $45 is well under its $10,000 cap, and its fee is $0.50.","code":"Rail comparison (fees are per payment)\nRail     Speed       Fee/payment  Max value  Settlement   Open\nACH      next day    $0.20        $25,000    net          Mon-Fri\nRTGS     immediate   $15.00       none       gross        Mon-Fri 08-17\nInstant  seconds     $0.50        $10,000    per payment  24/7"},
    {"section":"Practical: choose the right rail","question":"Which option should the gym choose, and why?","options":["A, because push payments started by members cost less","C, because RTGS gives finality for every membership fee","A, because the gym may not start a payment from a member's account","B, a recurring pull payment made with each member's authority"],"correct":3,"explanation":"A monthly membership fits a recurring pull payment such as a direct debit, which the payee starts with the payer's authority.","code":"Gym: FitHub    Members: 1,200    Fee: $40 on the 1st of each month\nOption A: ask every member to push $40 to the gym each month\nOption B: collect $40 each month by direct debit\n          (each member signs an authority once)\nOption C: take $40 from each member by RTGS each month"},
    {"section":"Practical: choose the right rail","question":"On Sunday you must pay a friend $12,000 in one payment. Using this table, what is the earliest it can be done?","options":["Instant, now, because it is open round the clock","RTGS, when it opens on Monday at 08:00","ACH, now, arriving on Monday as next day","ACH, on Monday, arriving the same morning"],"correct":1,"explanation":"$12,000 is over the instant cap, and ACH and RTGS are closed on Sunday. RTGS opens Monday 08:00 and settles immediately; ACH sent Monday arrives only the next day.","code":"Rail comparison (fees are per payment)\nRail     Speed       Fee/payment  Max value  Settlement   Open\nACH      next day    $0.20        $25,000    net          Mon-Fri\nRTGS     immediate   $15.00       none       gross        Mon-Fri 08-17\nInstant  seconds     $0.50        $10,000    per payment  24/7"},
  ] as SeedQuestion[]).map(retireAt([1,3,16,18,19,22,31,33,38,40,42,45,46,47,49])),
};
