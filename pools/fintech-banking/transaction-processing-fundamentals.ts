import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "transaction-processing-fundamentals",
  "idPrefix": "fin.processing",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "A card purchase is approved but the merchant hasn't been paid. Why?",
      "options": ["The card network lost the money in transit", "Approval means no payment is due at all", "The bank forgot to send the payment", "Authorization comes before clearing and settlement"],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A transfer is stuck in 'pending'. What helps you investigate?",
      "options": ["Changing its amount to force a retry", "Deleting it and asking for a new one", "Restarting the app to refresh the status", "Knowing which stages it must pass through"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "The transaction lifecycle",
      "question": "What is the first stage of the transaction lifecycle?",
      "options": [
        "Initiation",
        "Settlement",
        "Reconciliation",
        "Routing"
      ],
      "correct": 0,
      "explanation": "Stage 1."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage verifies the identity of whoever initiated the transaction?",
      "options": [
        "Settlement",
        "Routing",
        "Authentication",
        "Clearing"
      ],
      "correct": 2,
      "explanation": "Stage 2."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage checks account, currency, amount and format?",
      "options": [
        "Validation",
        "Settlement",
        "Notification",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "Stage 3."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage applies fraud, sanctions and limit controls?",
      "options": [
        "Routing",
        "Settlement",
        "Risk and compliance",
        "Notification"
      ],
      "correct": 2,
      "explanation": "Stage 4."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage permits the transaction and reserves funds where applicable?",
      "options": [
        "Routing",
        "Authorization",
        "Clearing",
        "Reconciliation"
      ],
      "correct": 1,
      "explanation": "Stage 5."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage identifies the destination or payment rail?",
      "options": [
        "Validation",
        "Authentication",
        "Routing",
        "Settlement"
      ],
      "correct": 2,
      "explanation": "Stage 6."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage processes the instruction and records entries?",
      "options": [
        "Routing",
        "Authentication",
        "Notification",
        "Execution and posting"
      ],
      "correct": 3,
      "explanation": "Stage 7."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage exchanges details and calculates obligations?",
      "options": [
        "Settlement",
        "Clearing",
        "Posting",
        "Validation"
      ],
      "correct": 1,
      "explanation": "Stage 8."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage discharges obligations between institutions?",
      "options": [
        "Clearing",
        "Routing",
        "Validation",
        "Settlement"
      ],
      "correct": 3,
      "explanation": "Stage 9."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage matches records and investigates discrepancies?",
      "options": [
        "Authorization",
        "Routing",
        "Reconciliation",
        "Initiation"
      ],
      "correct": 2,
      "explanation": "Stage 10."
    },
    {
      "section": "The transaction lifecycle",
      "question": "What is the final stage of the lifecycle?",
      "options": ["Initiation by the customer", "Validation of the details", "Notification and reporting", "Routing to the right rail"],
      "correct": 2,
      "explanation": "Stage 11."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Do all payment rails go through every stage in the same order?",
      "options": ["Yes — always identical for every rail", "Only card payments follow every stage", "Only wire transfers follow every stage", "No — stages vary by rail and may overlap"],
      "correct": 3,
      "explanation": "Course note."
    },
    {
      "section": "The transaction lifecycle",
      "question": "How many stages does the course's transaction lifecycle list?",
      "options": [
        "Three",
        "Five",
        "Twenty",
        "Eleven"
      ],
      "correct": 3,
      "explanation": "Eleven stages."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which comes first: clearing or settlement?",
      "options": [
        "Settlement",
        "They're the same step",
        "Clearing",
        "Neither happens"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "section": "Authentication versus authorization",
      "question": "What does authentication check?",
      "options": [
        "Who is making the request",
        "Whether funds are available",
        "Which rail to use",
        "The exchange rate"
      ],
      "correct": 0,
      "explanation": "Authentication."
    },
    {
      "section": "Authentication versus authorization",
      "question": "What does authorization decide?",
      "options": ["Whether this transaction may proceed", "Who the customer really is, by ID check", "Where the customer lives, for statements", "Which logo the bank shows on the receipt"],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Authentication versus authorization",
      "question": "A customer logs in correctly but their payment is declined for insufficient funds. Which step failed?",
      "options": [
        "Authorization",
        "Authentication",
        "Routing",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "Authorized vs authenticated."
    },
    {
      "section": "Authentication versus authorization",
      "question": "Which is an example of authentication?",
      "options": [
        "Checking the daily limit",
        "Calculating interchange",
        "Settling with the central bank",
        "Entering a one-time code"
      ],
      "correct": 3,
      "explanation": "Authentication."
    },
    {
      "section": "Authentication versus authorization",
      "question": "Can a customer be fully authenticated and still have a transaction declined?",
      "options": [
        "No, never",
        "Only on weekends",
        "Only for loans",
        "Yes"
      ],
      "correct": 3,
      "explanation": "Different checks."
    },
    {
      "section": "Limits, screening and holds",
      "question": "Which limits might a transaction be checked against?",
      "options": ["Only yearly totals for the account", "Only by the colour of the branch", "None — amounts are never limited", "Per transaction, per day or by channel"],
      "correct": 3,
      "explanation": "Limits."
    },
    {
      "section": "Limits, screening and holds",
      "question": "What does a hold do?",
      "options": ["Posts the transaction to the ledger at once", "Deletes the transaction from the records", "Reserves funds, lowering the available balance", "Increases the ledger balance temporarily"],
      "correct": 2,
      "explanation": "Hold."
    },
    {
      "section": "Limits, screening and holds",
      "question": "When is a hold released?",
      "options": ["When it posts, is cancelled or expires", "Never — holds are permanent", "Only at the end of the year", "When the customer next logs in"],
      "correct": 0,
      "explanation": "Release."
    },
    {
      "section": "Limits, screening and holds",
      "question": "A hold reduces which balance?",
      "options": [
        "The ledger balance",
        "The credit limit",
        "The available balance",
        "Equity"
      ],
      "correct": 2,
      "explanation": "Available."
    },
    {
      "section": "Limits, screening and holds",
      "question": "When does fraud and compliance screening happen?",
      "options": [
        "After settlement only",
        "Never",
        "At month end only",
        "Before money moves"
      ],
      "correct": 3,
      "explanation": "Screening."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "What does posting do?",
      "options": ["Moves money between two banks", "Authenticates the customer's login", "Routes the payment to a rail", "Records the entries in the ledger"],
      "correct": 3,
      "explanation": "Posting."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "What is clearing?",
      "options": ["Recording the entries in the bank's ledger", "Banks exchanging details and working out who owes whom", "Verifying the customer's identity at login", "Sending the customer a receipt by email"],
      "correct": 1,
      "explanation": "Clearing is when banks exchange payment details and work out who owes whom; settlement is when the money actually moves."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "What is settlement?",
      "options": ["Funds actually moving between institutions", "Checking the customer's PIN at the terminal", "Placing a hold on the customer's balance", "Calculating interest on the account"],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "Does authorization mean the merchant has received funds?",
      "options": ["Yes — always, at the same moment", "No — settlement often happens later", "Only for debit card payments", "Only for online payments"],
      "correct": 1,
      "explanation": "Course point."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "Which step actually moves money between banks?",
      "options": [
        "Settlement",
        "Clearing",
        "Authentication",
        "Validation"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "A transaction whose authorization was refused is what?",
      "options": [
        "Declined",
        "Failed",
        "Completed",
        "Pending"
      ],
      "correct": 0,
      "explanation": "Declined."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "A transaction whose processing couldn't finish is what?",
      "options": [
        "Declined",
        "Completed",
        "Settled",
        "Failed"
      ],
      "correct": 3,
      "explanation": "Failed."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "A transaction waiting for processing or confirmation is what?",
      "options": [
        "Declined",
        "Failed",
        "Reversed",
        "Pending"
      ],
      "correct": 3,
      "explanation": "Pending."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "When is a transaction completed?",
      "options": ["When it's first initiated", "When it's declined by the bank", "When all required stages are done", "While it's still pending"],
      "correct": 2,
      "explanation": "Completed."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "Why must statuses be accurate?",
      "options": ["It's decoration for the app's screens", "They don't really matter to anyone", "So pending isn't shown as failed or done", "To slow processing down deliberately"],
      "correct": 2,
      "explanation": "Accuracy."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "Declined vs failed: which is a refusal at authorization?",
      "options": [
        "Failed",
        "Both",
        "Declined",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Distinction."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "In the card example, who does the merchant send the authorization request to?",
      "options": [
        "The issuer directly",
        "Its acquirer",
        "The customer",
        "The central bank"
      ],
      "correct": 1,
      "explanation": "Acquirer."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "Who routes the authorization request to the issuer?",
      "options": [
        "The merchant",
        "The customer",
        "The acquirer's ATM",
        "The card network"
      ],
      "correct": 3,
      "explanation": "Network."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "Who approves or declines the card payment?",
      "options": ["The merchant selling the goods", "The issuer (the customer's bank)", "The acquirer (the merchant's bank)", "The card network routing it"],
      "correct": 1,
      "explanation": "Issuer."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "What happens after the customer gets a receipt?",
      "options": ["Capture, clearing and settlement, as applicable", "Nothing else happens after the receipt", "The card is cancelled for security", "The issuer pays the customer back"],
      "correct": 0,
      "explanation": "After auth."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "Order the authorization path: issuer, merchant, network, acquirer.",
      "options": [
        "Issuer, network, acquirer, merchant",
        "Network, merchant, issuer, acquirer",
        "Acquirer, issuer, merchant, network",
        "Merchant, acquirer, network, issuer"
      ],
      "correct": 3,
      "explanation": "Path."
    },
    {
      "section": "Practical: trace two transactions",
      "question": "Which two transactions do you trace in the practical?",
      "options": ["A mortgage and a fixed deposit account", "A debit card purchase and a bank transfer", "Two balance inquiries on one account", "Two refunds for the same purchase"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: trace two transactions",
      "question": "For each stage in the practical, what do you record?",
      "options": ["Only the time at which each stage happened", "Only the amount at each of the stages", "The system, its checks and balance effects", "Nothing — the stages are only read through"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Limits, screening and holds",
      "question": "A $300 card authorization places a hold. The ledger balance is $1,000. What happens to the ledger balance at authorization?",
      "options": [
        "It drops to $700",
        "It rises to $1,300",
        "It becomes $0",
        "It stays at $1,000"
      ],
      "correct": 3,
      "explanation": "Hold affects available only."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage would block a payment to a sanctioned person?",
      "options": [
        "Risk and compliance",
        "Routing",
        "Notification",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "Sanctions."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage notices that the account number has the wrong format?",
      "options": [
        "Settlement",
        "Reconciliation",
        "Validation",
        "Notification"
      ],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "section": "Limits, screening and holds",
      "question": "A customer tries to send $6,000 with a $5,000 daily limit. What should happen?",
      "options": ["It's declined, or held for review", "It goes through anyway", "The limit doubles for the day", "The account is closed"],
      "correct": 0,
      "explanation": "Limits."
    },
    {
      "section": "Why should you know this?",
      "question": "Where do bugs and failures in transaction processing tend to happen?",
      "options": ["Only in the colours used by the app", "Only at the ATM when cash is dispensed", "Nowhere — processing is reliable", "In the gaps between a payment's many steps"],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "Clearing vs posting: which happens between institutions?",
      "options": [
        "Posting",
        "Both equally",
        "Neither",
        "Clearing"
      ],
      "correct": 3,
      "explanation": "Between banks."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The merchant calls support at 10:05 saying they haven't been paid. What is the best explanation?","options":["The approval failed, so the sale should be re-run","Approval came first; clearing and settlement follow later","The issuer approved, so funds must already have moved","The receipt was printed, so the payment has completed"],"correct":1,"explanation":"Authorization does not mean the merchant has received funds. Clearing and settlement happen later, and neither has started yet.","code":"10:00:02  POS     auth request   $100.00  card ****4411\n10:00:03  issuer  APPROVED       auth code 08812\n10:00:03  POS     receipt printed\n10:05:00  merchant: \"funds not in our account yet\"\n          clearing: not started   settlement: not started"},
    {"section":"Why should you know this?","question":"A transfer is stuck in \"pending\". Based on this trace, which stage should you check next?","options":["Execution and posting, the next stage","Clearing, as routing is the last step","Validation, as it ran too quickly","Reconciliation, which runs straight after routing"],"correct":0,"explanation":"In the course's lifecycle, execution and posting follows routing. It is the first stage with no record, so it is where to look.","code":"TRF-3390  stage log\n  initiation            done   09:12:01\n  authentication        done   09:12:01\n  validation            done   09:12:02\n  risk and compliance   done   09:12:04\n  authorization         done   09:12:04\n  routing               done   09:12:05"},
    {"section":"Why should you know this?","question":"You are designing a transaction service. At which stage should funds be reserved?","options":["Authorization, when the transaction is permitted","Validation, when the amount format is checked","Initiation, as soon as the request arrives","Settlement, when the banks exchange funds"],"correct":0,"explanation":"Authorization permits the transaction and reserves funds where applicable; that is where a hold belongs."},
    {"section":"The transaction lifecycle","question":"One stage is missing from this lifecycle log. Which one?","options":["Capture","Execution and posting","Approval","Authorization review"],"correct":1,"explanation":"The course lifecycle runs routing, then execution and posting (process the instruction and record entries), then clearing.","code":"1 initiation          6 routing\n2 authentication      7 ?\n3 validation          8 clearing\n4 risk and compliance 9 settlement\n5 authorization      10 reconciliation\n                     11 notification and reporting"},
    {"section":"The transaction lifecycle","question":"At which lifecycle stage was this payment rejected?","options":["Authentication","Validation","Risk and compliance","Routing"],"correct":1,"explanation":"Validation checks account, currency, amount and format. The customer was authenticated, but the account number has the wrong format.","code":"PAY-5108  received 14:02:11\n  authenticated: yes (one-time code)\n  check: account number format     FAIL\n  reason: \"beneficiary account has 9 digits, expected 10\"\n  status: rejected"},
    {"section":"The transaction lifecycle","question":"Which stage produced this result?","options":["Risk and compliance","Authentication","Validation","Authorization"],"correct":0,"explanation":"Risk and compliance applies fraud, sanctions and limit controls. Identity and format already passed; the sanctions match stops the payment.","code":"PAY-5122  amount $4,800.00\n  identity verified          OK\n  account/currency/format    OK\n  sanctions list             MATCH \"beneficiary name\"\n  action                     blocked, case opened"},
    {"section":"The transaction lifecycle","question":"Which lifecycle stage does this daily job perform?","options":["Clearing","Settlement","Notification and reporting","Reconciliation"],"correct":3,"explanation":"Reconciliation matches records and investigates discrepancies; here one ledger item has no match in the processor report.","code":"job: daily-match  date: 2024-07-02\n  ledger items:              1,204\n  processor report items:    1,203\n  matched:                   1,203\n  unmatched:                 1  -> opened investigation INV-77"},
    {"section":"The transaction lifecycle","question":"Which statement about the course's lifecycle is false?","options":["Stages vary by payment rail","Some stages may run asynchronously","Some stages may be combined into one step","Every rail runs all eleven stages strictly one by one"],"correct":3,"explanation":"The lesson says stages vary by payment rail and may run asynchronously or be combined."},
    {"section":"The transaction lifecycle","question":"Which stage communicates the outcome to the customer and retains records?","options":["Reconciliation of records","Settlement between banks","Execution and posting","Notification and reporting"],"correct":3,"explanation":"Notification and reporting is the final stage: communicate outcomes and retain records."},
    {"section":"The transaction lifecycle","question":"Which stage identifies the destination or payment rail for this instruction?","options":["Execution and posting","Routing","Clearing","Validation"],"correct":1,"explanation":"Routing identifies the destination or payment rail. It comes after authorization and before execution and posting.","code":"PAY-5140  $2,000.00 to account 0039-117 at Riverbank\n  authorized         yes, funds reserved\n  next step          choose the rail and destination\n     options seen:   card network / ACH / wire\n  selected           wire"},
    {"section":"Authentication versus authorization","question":"What does this log show?","options":["Authentication failed after the code","Both authentication and authorization passed","Authentication passed; authorization refused","Validation failed on the amount format"],"correct":2,"explanation":"The password and one-time code show the customer is authenticated. Authorization then refuses, because there are not enough funds.","code":"11:20:01  login user=c-2201          password OK\n11:20:09  one-time code              OK\n11:21:40  transfer $900.00 requested\n11:21:41  available balance $640.00\n11:21:41  result                     DECLINED insufficient funds"},
    {"section":"Authentication versus authorization","question":"Why was the withdrawal never authorized?","options":["Authentication failed, so it never got to it","The daily limit was exceeded by the $200","Authorization ran and found too few funds","The issuer approved it, then the ATM failed"],"correct":0,"explanation":"The PIN checks who is making the request; it failed three times, so the system never reached the decision on whether the transaction is allowed.","code":"ATM-77  card ****9020  withdrawal $200.00\n  PIN attempt 1   wrong\n  PIN attempt 2   wrong\n  PIN attempt 3   wrong   -> card retained\n  funds check     not performed"},
    {"section":"Authentication versus authorization","question":"Which of these checks are authorization checks?","options":["1 and 3","2 and 4","1, 3 and 5","2, 4 and 5"],"correct":1,"explanation":"Authorization decides whether this transaction is allowed: enough funds and limits. Password, one-time code and PIN are authentication.","code":"1  password matches the stored credential\n2  enough funds for the amount requested\n3  one-time code sent to the phone is correct\n4  daily limit not exceeded by this payment\n5  PIN entered at the terminal is correct"},
    {"section":"Authentication versus authorization","question":"A support agent says: \"The customer entered the right PIN, so the payment can't have been declined.\" Why is this wrong?","options":["A correct PIN means the payment was authorized","PINs are checked only after settlement","Authentication is not authorization; funds or limits can fail","A decline can only happen when the PIN is wrong"],"correct":2,"explanation":"A customer can be fully authenticated and still have a transaction declined, for example for insufficient funds or an exceeded limit."},
    {"section":"Authentication versus authorization","question":"Which question does authentication answer?","options":["Is this transaction allowed?","Which rail should carry it?","Who owes whom after clearing?","Who is making this request?"],"correct":3,"explanation":"Authentication checks who is making the request; authorization decides whether this transaction is allowed."},
    {"section":"Limits, screening and holds","question":"What are the ledger and available balances after this authorization?","options":["Ledger $700, available $700","Ledger $700, available $1,000","Ledger $1,000, available $700","Ledger $1,000, available $1,000"],"correct":2,"explanation":"A hold reserves funds, so available drops by $300 to $700, while the ledger balance is unchanged until the transaction posts.","code":"Account 22-801\n  ledger balance      $1,000.00\n  available balance   $1,000.00\n12:00  card auth $300.00  APPROVED  -> hold placed\n       posting: not yet"},
    {"section":"Limits, screening and holds","question":"What are the balances at the end of this sequence?","options":["Ledger $650, available $650","Ledger $950, available $650","Ledger $1,000, available $650","Ledger $950, available $950"],"correct":1,"explanation":"Posting the $50 lowers the ledger to $950 and releases its hold. The $300 hotel hold still reduces available: 950 - 300 = 650.","code":"Start: ledger $1,000.00, available $1,000.00, no holds\n09:00  hotel card auth   $300.00  hold placed\n11:00  cafe card auth     $50.00  hold placed\n17:00  cafe $50.00 posts; its hold is released\n17:00  hotel hold still active"},
    {"section":"Limits, screening and holds","question":"The hold below expires. What is the available balance afterwards?","options":["$680.00","$560.00","$800.00","$920.00"],"correct":2,"explanation":"An expired hold is released, so the reserved $120 is available again. The ledger never changed, so available returns to $800.","code":"Account 31-450\n  ledger balance       $800.00\n  hold H-19  $120.00  placed 01 Jun  (auth never captured)\n  available balance    $680.00\n08 Jun  hold H-19 expired"},
    {"section":"Limits, screening and holds","question":"The customer has already sent $3,500 today. Checking each request on its own, which one is refused?","options":["A","B","C","D"],"correct":2,"explanation":"3,500 + 1,600 = 5,100 breaks the $5,000 daily limit. A reaches 4,900; B and D stay within the $1,000 per-transaction mobile limit and the daily limit (4,400 and 4,500).","code":"limits:\n  per_transaction:  2000.00\n  daily:            5000.00\n  mobile_per_txn:   1000.00\nrequests:\n  A  $1,400.00  web        C  $1,600.00  web\n  B    $900.00  mobile     D  $1,000.00  mobile"},
    {"section":"Limits, screening and holds","question":"When are fraud and compliance screening and limit checks done?","options":["Before money moves","During settlement between banks","After posting, at end of day","Only during reconciliation"],"correct":0,"explanation":"Before money moves, the system checks limits, runs fraud and compliance screening, and may place a hold."},
    {"section":"Limits, screening and holds","question":"Which statement about holds is false?","options":["A hold lowers the available balance","A hold is released when the transaction posts","A hold can be released when it expires","A hold lowers the ledger balance at once"],"correct":3,"explanation":"A hold reserves funds so the available balance drops even though nothing is posted yet. The ledger balance changes only on posting."},
    {"section":"Posting, clearing and settlement","question":"When does the merchant's bank actually receive the funds?","options":["Mon 10:00, at authorization","Mon 23:00, at posting","Tue 02:00, at clearing","Wed 09:00, at settlement"],"correct":3,"explanation":"Settlement is the actual discharge of the obligations, when funds move between institutions. Clearing only calculates who owes whom.","code":"Mon 10:00  authorization approved, hold placed\nMon 23:00  entries posted to the customer's account\nTue 02:00  clearing file exchanged, obligations calculated\nWed 09:00  settlement between issuer and acquirer\nWed 09:05  merchant account credited by acquirer"},
    {"section":"Posting, clearing and settlement","question":"Clearing has calculated these obligations. If they are netted, what is to be settled?","options":["Riverbank pays Northbank $250.00","Northbank pays Riverbank $250.00","Northbank pays Riverbank $1,150.00","Each bank pays the other in full"],"correct":1,"explanation":"Clearing calculates who owes whom: 700 - 450 = 250, owed by Northbank. Settlement then discharges that obligation.","code":"Clearing run 2024-07-02\n  transaction details exchanged: 214 items\n  Northbank owes Riverbank   $700.00\n  Riverbank owes Northbank   $450.00\nSettlement: pending"},
    {"section":"Posting, clearing and settlement","question":"Which label belongs to which step?","options":["X posting, Y clearing, Z settlement","X clearing, Y posting, Z settlement","X posting, Y settlement, Z clearing","X settlement, Y clearing, Z posting"],"correct":0,"explanation":"Posting records entries in the ledger, clearing exchanges details and calculates who owes whom, and settlement discharges the obligations.","code":"Card payment C-118, three back-office steps\nStep X: entries recorded in our ledger for the customer\nStep Y: transaction details exchanged with the other bank,\n        amounts owed calculated\nStep Z: funds moved between the two banks"},
    {"section":"Posting, clearing and settlement","question":"Which statement is false?","options":["Clearing happens between institutions","Posting records entries in the ledger","Settlement often comes after authorization","An approved card payment has already settled"],"correct":3,"explanation":"Authorization does not necessarily mean the merchant has received funds; settlement often happens later."},
    {"section":"Posting, clearing and settlement","question":"What is the difference between clearing and settlement?","options":["Clearing works out what is owed; settlement pays it","Clearing moves the funds; settlement records them","They are two names for exactly the same step","Settlement happens first, then clearing checks it"],"correct":0,"explanation":"Clearing is the exchange of details and the calculation of who owes whom; settlement is the actual discharge of those obligations."},
    {"section":"Completion, failure, decline and pending","question":"Which status should each of these transactions show?","options":["T1 failed, T2 declined, T3 pending, T4 completed","T1 declined, T2 failed, T3 pending, T4 completed","T1 declined, T2 pending, T3 failed, T4 completed","T1 declined, T2 failed, T3 completed, T4 pending"],"correct":1,"explanation":"Declined means authorization was refused, failed means processing couldn't finish, pending means waiting for processing or confirmation, completed means all required stages are done.","code":"Status review, payments desk\nT1  issuer refused: insufficient funds\nT2  connection to rail lost mid-process, could not finish\nT3  sent to rail, waiting for confirmation\nT4  all required stages done"},
    {"section":"Completion, failure, decline and pending","question":"What is wrong with this app screen?","options":["It should show pending, not failed","It should show declined, not failed","It should show completed, as it was sent","Nothing; waiting for confirmation is a failure"],"correct":0,"explanation":"A payment waiting for processing or confirmation is pending. Showing it as failed misleads the customer and support.","code":"Payment to A. Cole       $250.00\nStatus shown:            FAILED\nBackend record:\n  stage reached:         sent to rail\n  awaiting:              confirmation from receiving bank"},
    {"section":"Completion, failure, decline and pending","question":"How many of these transactions should show \"declined\"?","options":["1","2","3","4"],"correct":1,"explanation":"Declined means authorization was refused: T1 and T3. T2 failed, T4 is pending and T5 is completed.","code":"T1  authorization refused: daily limit exceeded\nT2  processing could not finish: core system timeout\nT3  authorization refused: insufficient funds\nT4  waiting for confirmation from the network\nT5  all required stages done"},
    {"section":"Completion, failure, decline and pending","question":"What is the difference between declined and failed?","options":["Declined: authorization refused; failed: processing couldn't finish","They mean the same thing","Declined: processing couldn't finish; failed: authorization refused","Declined is only for cards; failed is only for transfers"],"correct":0,"explanation":"The lesson defines declined as authorization refused and failed as processing that couldn't finish."},
    {"section":"Completion, failure, decline and pending","question":"A transfer's status is shown as \"completed\". What must be true?","options":["Authorization was approved, and nothing more","It has been initiated and is waiting","It was declined but then retried","All its required stages are done"],"correct":3,"explanation":"Completed means all required stages are done."},
    {"section":"Example: a $100 card payment","question":"One hop is missing from this authorization path. Which?","options":["The customer","The central bank","The card network","The merchant's terminal"],"correct":2,"explanation":"The acquirer routes the request through the card network to the issuer, and the response travels back through the network.","code":"1  merchant  -> acquirer        auth request $100.00\n2  acquirer  -> ?               auth request $100.00\n3  ?         -> issuer          auth request $100.00\n4  issuer    -> ?               APPROVED\n5  ?         -> acquirer        APPROVED"},
    {"section":"Example: a $100 card payment","question":"Who made the decision recorded in this log?","options":["The merchant","The acquirer","The card network","The issuing bank"],"correct":3,"explanation":"The customer's issuing bank approves the transaction. The acquirer and network only route the request and the response.","code":"10:00:01  merchant   -> acquirer   auth $100.00\n10:00:01  acquirer   -> network    auth $100.00\n10:00:02  network    -> issuer     auth $100.00\n10:00:02  issuer     response      APPROVED\n10:00:03  merchant   receipt printed"},
    {"section":"Example: a $100 card payment","question":"After step 5, what still has to happen before the merchant receives funds?","options":["Nothing; the merchant was paid at step 4","A second authorization from the issuer","Capture, clearing and settlement","Reconciliation only, then the merchant is paid"],"correct":2,"explanation":"Capture, clearing and settlement follow afterwards, so the merchant receives funds later.","code":"1 customer buys goods for $100.00\n2 merchant sends auth request to acquirer\n3 acquirer routes it via card network to issuer\n4 issuer approves; response returns via network and acquirer\n5 merchant gives the customer a receipt\n6 ?"},
    {"section":"Example: a $100 card payment","question":"In the $100 example, in what order does the approval response travel back?","options":["Issuer, network, acquirer, merchant","Issuer, acquirer, network, merchant","Issuer, merchant, acquirer, network","Network, issuer, acquirer, merchant"],"correct":0,"explanation":"The response travels back through the network and acquirer to the merchant, the reverse of the request path."},
    {"section":"Example: a $100 card payment","question":"In the $100 example, which party gives the customer a receipt?","options":["The issuer","The card network","The merchant","The acquirer"],"correct":2,"explanation":"Once the approval returns, the merchant gives the customer a receipt."},
    {"section":"Practical: trace two transactions","question":"Which row in this debit card trace has the balances wrong? Start: ledger $1,000, available $1,000.","options":["authentication","authorization","posting","settlement"],"correct":2,"explanation":"Posting records the $100 and releases the hold, so both balances should be $900. Counting the purchase twice gives the wrong $800 available.","code":"stage           system     ledger     available\nauthentication  terminal   $1,000     $1,000\nauthorization   issuer     $1,000     $900\nposting         issuer     $900       $800\nsettlement      network    $900       $900"},
    {"section":"Practical: trace two transactions","question":"In this bank transfer trace, which two rows have their checks swapped?","options":["authentication and validation","validation and risk and compliance","authentication and authorization","risk and compliance and authorization"],"correct":3,"explanation":"Sanctions and fraud screening belong to risk and compliance, and deciding whether there are enough funds belongs to authorization, so those two rows are swapped.","code":"stage                what is checked\nauthentication       one-time code from the customer\nvalidation           account number, currency, amount, format\nrisk and compliance  enough funds in the account for the amount\nauthorization        sanctions and fraud screening"},
    {"section":"Practical: trace two transactions","question":"In a debit card purchase trace, at which stage does the ledger balance first change?","options":["Execution and posting","Authorization","Authentication","Notification and reporting"],"correct":0,"explanation":"Authorization places a hold, which lowers only the available balance. The ledger balance changes when entries are recorded at posting."},
    {"section":"Practical: trace two transactions","question":"What does the practical ask you to write for each stage of the two traces?","options":["The system, what is checked, and the balance effects","The stage's name and its run time only","Only the amount and currency of each transaction","The customer's name and address at each stage"],"correct":0,"explanation":"For each stage you write which system does the work, what is checked, and what happens to the ledger and available balances."},
  ] as SeedQuestion[]).map(retireAt([1,2,15,16,18,21,22,24,26,35,36,43,44,48,49])),
};
