import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "clearing-settlement-and-reconciliation",
  "idPrefix": "fin.recon",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why is reconciliation one of the most common fintech engineering jobs?",
      "options": ["Money is only safe when records agree, and it proves it", "It's mostly a marketing task for the finance team", "It only needs to happen once a year at audit", "Banks don't actually reconcile their records"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Your ledger says a payment settled but the processor report doesn't have it. What do you do?",
      "options": ["Investigate the gap as a reconciliation exception", "Ignore it until the next month-end close", "Delete the ledger entry so they match", "Close the customer's account to be safe"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Unexplained amounts sit in a suspense account. What should happen?",
      "options": ["They stay there permanently as a buffer", "They become profit at the end of the year", "They should be investigated and cleared", "They're deleted once a month has passed"],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which step approves a transaction and may reserve funds?",
      "options": [
        "Clearing",
        "Settlement",
        "Authorization",
        "Reconciliation"
      ],
      "correct": 2,
      "explanation": "Authorization."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which step exchanges details and works out obligations between institutions?",
      "options": [
        "Clearing",
        "Authorization",
        "Settlement",
        "Posting"
      ],
      "correct": 0,
      "explanation": "Clearing."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which step actually moves the money to discharge obligations?",
      "options": [
        "Clearing",
        "Settlement",
        "Authorization",
        "Validation"
      ],
      "correct": 1,
      "explanation": "Settlement."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "What is a clearing house?",
      "options": ["A local bank branch that handles cash", "A body that works out what banks owe and settles", "A card issuer that approves transactions", "A credit bureau that scores borrowers"],
      "correct": 1,
      "explanation": "Clearing house."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Where do banks often hold settlement accounts?",
      "options": [
        "At the merchant",
        "At SWIFT",
        "At the gateway",
        "At the central bank"
      ],
      "correct": 3,
      "explanation": "Settlement accounts."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Are authorization, clearing and settlement the same thing?",
      "options": ["No — they're three different steps", "Yes — they're the same step", "Only for card payments", "Only for wire transfers"],
      "correct": 0,
      "explanation": "Distinct."
    },
    {
      "section": "Settlement concepts",
      "question": "What is finality?",
      "options": ["The first step of every payment", "A type of fee charged on transfers", "When a settled payment can no longer be undone", "A formal complaint raised by a customer"],
      "correct": 2,
      "explanation": "Finality."
    },
    {
      "section": "Settlement concepts",
      "question": "What are settlement cycles?",
      "options": ["The schedule of settlement runs", "Loan repayment schedules", "Card expiry dates", "Interest calculation periods"],
      "correct": 0,
      "explanation": "Cycles."
    },
    {
      "section": "Settlement concepts",
      "question": "What does end-of-day processing do?",
      "options": ["Opens new accounts for the next day", "Closes the day, posts interest and fees, reports", "Approves the day's pending card payments", "Issues new currency for the next day"],
      "correct": 1,
      "explanation": "EOD."
    },
    {
      "section": "Settlement concepts",
      "question": "Settlement during the day is called what?",
      "options": [
        "End-of-day",
        "Batch only",
        "Intraday processing",
        "Monthly close"
      ],
      "correct": 2,
      "explanation": "Intraday."
    },
    {
      "section": "Settlement concepts",
      "question": "Settling each payment individually is which kind of settlement?",
      "options": [
        "Net",
        "Final",
        "Gross",
        "Suspense"
      ],
      "correct": 2,
      "explanation": "Gross."
    },
    {
      "section": "Settlement concepts",
      "question": "Offsetting obligations and settling the difference is which kind?",
      "options": [
        "Gross",
        "Net",
        "Intraday",
        "Final"
      ],
      "correct": 1,
      "explanation": "Net."
    },
    {
      "section": "What reconciliation compares",
      "question": "Which records does reconciliation match?",
      "options": ["Customer emails sent in about payments", "Bank, processor and settlement reports vs the ledger", "Staff rotas that each branch publishes", "Marketing reports prepared for each product"],
      "correct": 1,
      "explanation": "Sources."
    },
    {
      "section": "What reconciliation compares",
      "question": "On which fields should matched records agree?",
      "options": [
        "Customer's favourite colour",
        "Identifier, amount, date and status",
        "Branch name",
        "Logo"
      ],
      "correct": 1,
      "explanation": "Match keys."
    },
    {
      "section": "What reconciliation compares",
      "question": "What is the ledger compared with in processor reconciliation?",
      "options": [
        "The customer's diary",
        "The central bank's rates",
        "The processor's report",
        "The card design"
      ],
      "correct": 2,
      "explanation": "Processor."
    },
    {
      "section": "What reconciliation compares",
      "question": "Statement reconciliation compares the ledger with what?",
      "options": [
        "The interest rate",
        "The bank statement",
        "The chart of accounts only",
        "A credit score"
      ],
      "correct": 1,
      "explanation": "Statement."
    },
    {
      "section": "Suspense accounts",
      "question": "What is a suspense account?",
      "options": ["A permanent account for the bank's profit", "A savings account for a customer", "A temporary account for unmatched amounts", "A frozen account under investigation"],
      "correct": 2,
      "explanation": "Suspense."
    },
    {
      "section": "Suspense accounts",
      "question": "Why use a suspense account?",
      "options": ["So the books balance while it's investigated", "To hide fraud from the auditors", "To earn interest on the unmatched amounts", "To avoid doing reconciliation at all"],
      "correct": 0,
      "explanation": "Purpose."
    },
    {
      "section": "Suspense accounts",
      "question": "Should items be left in suspense indefinitely?",
      "options": ["Yes — they can stay indefinitely", "No — they must be resolved and cleared", "Only small amounts may stay there", "Only until the month end, then they're kept"],
      "correct": 1,
      "explanation": "Clear them."
    },
    {
      "section": "Common discrepancies",
      "question": "A transaction appears in the processor report but not the ledger. What kind of discrepancy?",
      "options": [
        "Duplicate",
        "Missing transaction",
        "Timing difference",
        "Matched"
      ],
      "correct": 1,
      "explanation": "Missing."
    },
    {
      "section": "Common discrepancies",
      "question": "The same transaction is recorded twice. What kind of discrepancy?",
      "options": [
        "Missing",
        "Timing difference",
        "Duplicate",
        "Unmatched amount only"
      ],
      "correct": 2,
      "explanation": "Duplicate."
    },
    {
      "section": "Common discrepancies",
      "question": "Both records have the transaction but with different amounts. What kind?",
      "options": [
        "Missing",
        "Duplicate",
        "Unmatched",
        "Timing difference"
      ],
      "correct": 2,
      "explanation": "Unmatched."
    },
    {
      "section": "Common discrepancies",
      "question": "Both records are correct but fall on different days because of a cut-off. What kind?",
      "options": [
        "Duplicate",
        "Missing",
        "Fraud",
        "Timing difference"
      ],
      "correct": 3,
      "explanation": "Timing."
    },
    {
      "section": "Common discrepancies",
      "question": "Which discrepancy type doesn't need a correcting entry, just patience until the next day's file?",
      "options": [
        "A duplicate",
        "A missing posting",
        "A wrong amount",
        "A timing difference"
      ],
      "correct": 3,
      "explanation": "Timing resolves."
    },
    {
      "section": "Exception resolution",
      "question": "What is the first step in resolving a reconciliation exception?",
      "options": [
        "Identify it",
        "Correct a random record",
        "Delete both records",
        "Close the account"
      ],
      "correct": 0,
      "explanation": "Step 1."
    },
    {
      "section": "Exception resolution",
      "question": "After identifying an exception, what comes next?",
      "options": ["Ignore it, since it's been logged", "Write it off immediately as a loss", "Investigate the source records for the cause", "Email the customer to ask what happened"],
      "correct": 2,
      "explanation": "Investigate."
    },
    {
      "section": "Exception resolution",
      "question": "How should the wrong record be fixed?",
      "options": [
        "Edited directly with no trail",
        "Deleted",
        "Corrected with proper entries",
        "Left as is"
      ],
      "correct": 2,
      "explanation": "Correct properly."
    },
    {
      "section": "Exception resolution",
      "question": "What is the last step of resolving an exception?",
      "options": [
        "Delete the evidence",
        "Close the bank",
        "Document the resolution",
        "Send a chargeback"
      ],
      "correct": 2,
      "explanation": "Document."
    },
    {
      "section": "Practical: reconcile three reports",
      "question": "Which three reports does the practical reconcile?",
      "options": ["A ledger, a processor report and a settlement report", "Three customer statements from different months", "Three card designs for the new product range", "Three marketing plans for the next quarter"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: reconcile three reports",
      "question": "For each mismatch in the practical, what must you decide?",
      "options": ["Which record is wrong, then the correcting entries", "Which customer is to blame for the mismatch", "Which bank should be closed because of it", "Nothing — mismatches resolve themselves"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "A card payment is authorized but hasn't settled. Has the merchant been paid?",
      "options": [
        "Not yet",
        "Yes",
        "Only half",
        "Only for debit cards"
      ],
      "correct": 0,
      "explanation": "Settlement later."
    },
    {
      "section": "Settlement concepts",
      "question": "After finality, can the payment system reverse a settled payment?",
      "options": [
        "Yes, anytime",
        "No",
        "Only on Fridays",
        "Only for cards"
      ],
      "correct": 1,
      "explanation": "Finality."
    },
    {
      "section": "Common discrepancies",
      "question": "A processor sent the same settlement file twice and both were loaded. Which discrepancy results?",
      "options": [
        "Missing transactions",
        "Timing differences",
        "Nothing",
        "Duplicates"
      ],
      "correct": 3,
      "explanation": "Duplicate file."
    },
    {
      "section": "What reconciliation compares",
      "question": "Why reconcile processor reports with the ledger daily?",
      "options": ["Regulators ban reconciling it that often", "To catch missing or mismatched items fast", "To slow processing down for extra checks", "It's optional decoration for the reports"],
      "correct": 1,
      "explanation": "Timeliness."
    },
    {
      "section": "Suspense accounts",
      "question": "An incoming payment has no matching account number. Where might it be held while investigated?",
      "options": [
        "The customer's savings",
        "Fee income",
        "A suspense account",
        "Equity"
      ],
      "correct": 2,
      "explanation": "Unallocated."
    },
    {
      "section": "Exception resolution",
      "question": "A $50 difference is found between ledger and settlement. Can you just adjust the total to match?",
      "options": ["No — find and fix the specific record", "Yes, always, to keep the books tidy", "Only if the difference is small enough", "Only at year end, during the audit"],
      "correct": 0,
      "explanation": "No plugs."
    },
    {
      "section": "Settlement concepts",
      "question": "Which processing run posts interest and fees and produces reports?",
      "options": [
        "Authorization",
        "End-of-day processing",
        "Intraday clearing",
        "Capture"
      ],
      "correct": 1,
      "explanation": "EOD."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Clearing vs settlement: which calculates and which pays?",
      "options": ["Clearing works out obligations; settlement pays them", "Settlement works out obligations; clearing pays them", "Both of them pay the obligations", "Neither of them pays anything"],
      "correct": 0,
      "explanation": "Roles."
    },
    {
      "section": "Common discrepancies",
      "question": "Name the four common discrepancy types in the lesson.",
      "options": ["Fraud, theft, typos and interest", "Debits, credits, holds and fees", "Gross, net, final and intraday", "Missing, duplicate, unmatched, timing"],
      "correct": 3,
      "explanation": "Four types."
    },
    {
      "section": "Why should you know this?",
      "question": "A batch arrives twice. What should reconciliation do before posting?",
      "options": [
        "Detect the duplicates",
        "Post both",
        "Delete the ledger",
        "Close the batch rail"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Settlement concepts",
      "question": "Why does finality matter to banks?",
      "options": ["It sets the interest rates for loans", "It issues cards to customers", "It opens accounts for customers", "It shows when a payment is irrevocable"],
      "correct": 3,
      "explanation": "Certainty."
    },
    {
      "section": "What reconciliation compares",
      "question": "A ledger entry and processor record have the same amount and date but different statuses. Are they matched?",
      "options": ["Yes — they match perfectly on all fields", "Not fully — the status difference needs checking", "Status doesn't matter when matching records", "They're duplicates of each other, so delete one"],
      "correct": 1,
      "explanation": "All fields."
    },
    {
      "section": "Exception resolution",
      "question": "Why document every resolution?",
      "options": ["An audit trail, and the cause can be prevented", "To fill up disk space on the servers", "It's optional, depending on the team", "For marketing material about reliability"],
      "correct": 0,
      "explanation": "Audit."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which organisation calculates what each bank owes for a batch of payments?",
      "options": [
        "A card issuer",
        "A clearing house",
        "A merchant",
        "A credit bureau"
      ],
      "correct": 1,
      "explanation": "Clearing house."
    },
    {
      "section": "Suspense accounts",
      "question": "Does using a suspense account keep debits equal to credits?",
      "options": ["No — the books go out of balance", "Only for loan accounts", "Yes — the books still balance", "Only for card accounts"],
      "correct": 2,
      "explanation": "Balance."
    },
    {
      "section": "Practical: reconcile three reports",
      "question": "What type of data does the reconciliation practical use?",
      "options": [
        "Real customer data",
        "Live production data",
        "Simulated reports",
        "Social media data"
      ],
      "correct": 2,
      "explanation": "Simulated."
    },
    {
      "section": "Settlement concepts",
      "question": "Net settlement needs less of what than gross settlement?",
      "options": [
        "Messaging",
        "Reconciliation",
        "Accounts",
        "Liquidity"
      ],
      "correct": 3,
      "explanation": "Liquidity."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The morning recon run shows this. What should happen next?","options":["Raise TX-502 as an exception and investigate the gap","Delete TX-502 from the ledger so the totals agree","Add TX-502 to the processor report by hand","Accept it, as two of the three items already match"],"correct":0,"explanation":"The ledger says TX-502 settled but the processor has no record of it. That gap is exactly what reconciliation exists to investigate; neither record is changed until the cause is known.","code":"Recon run 2026-03-04       ledger vs processor\nLedger (SETTLED)           Processor report\nTX-501   120.00            TX-501   120.00\nTX-502    75.50            TX-503    40.00\nTX-503    40.00\nTotals   235.50                     160.00"},
    {"section":"Why should you know this?","question":"Two batch files arrive this morning. How much should actually be posted?","options":["1,200.00, since both files were delivered","300.00, splitting the total across both files","600.00, after holding back the second copy","0.00, until the sender confirms both files"],"correct":2,"explanation":"The same batch arrived twice. Reconciliation should detect the duplicates before posting, so only one copy (3 items, 600.00) is posted.","code":"09:02  received BATCH-0412   3 items   600.00\n09:47  received BATCH-0412   3 items   600.00\n       (same batch id, same item ids and amounts)\nPosting queue before checks:  6 items  1,200.00\nDuplicate check:              not yet run"},
    {"section":"Why should you know this?","question":"Which of these is NOT one of the lesson's three reconciliation use cases?","options":["Chasing a settled payment the processor report lacks","Approving a card payment and reserving the funds","Catching a batch that arrived twice before posting","Clearing unexplained amounts sitting in suspense"],"correct":1,"explanation":"Approving a payment and reserving funds is authorization. The three use cases are a missing processor record, a duplicate batch and suspense items to clear."},
    {"section":"Authorization, clearing and settlement","question":"In this card payment timeline, which event is clearing?","options":["The Day 0 09:14 event","The Day 1 10:00 event","None; clearing and settlement are one event","The Day 0 18:00 event"],"correct":3,"explanation":"Clearing exchanges the details and works out who owes what (18:00). The 09:14 approval is authorization and the Day 1 10:00 movement is settlement.","code":"Day 0 09:14  Issuer approves 80.00 and holds it on the card account\nDay 0 18:00  Network exchanges the day's details; issuer owes\n             the merchant's bank 80.00\nDay 1 10:00  80.00 moves between the banks' settlement accounts\nDay 1 10:05  Merchant's bank credits the merchant"},
    {"section":"Authorization, clearing and settlement","question":"Using the same timeline, what is true at Day 0 20:00?","options":["The merchant's bank has already received the 80.00","Nothing has happened yet beyond a card approval","The obligation is known but no money has moved yet","The payment has settled and reached finality"],"correct":2,"explanation":"By 20:00 clearing has worked out the 80.00 obligation, but settlement (the actual movement of money) only happens on Day 1.","code":"Day 0 09:14  Issuer approves 80.00 and holds it on the card account\nDay 0 18:00  Network exchanges the day's details; issuer owes\n             the merchant's bank 80.00\nDay 1 10:00  80.00 moves between the banks' settlement accounts\nDay 1 10:05  Merchant's bank credits the merchant"},
    {"section":"Authorization, clearing and settlement","question":"A clearing house describes its daily cycle. Which step is settlement?","options":["Step 4","Step 2","Step 3","Step 1"],"correct":0,"explanation":"Settlement actually moves the money to discharge the obligations, here between settlement accounts at the central bank. Steps 1-3 are the clearing work.","code":"Step 1  Receive 4,812 payments from 12 member banks\nStep 2  Calculate what each bank owes or is owed\nStep 3  Send each bank its obligation figure\nStep 4  Move the money between settlement accounts at the central bank\nStep 5  Publish the day's settlement report"},
    {"section":"Authorization, clearing and settlement","question":"A merchant sees \"authorized\" on a payment and asks if the money is in their account. What is correct?","options":["Yes, authorization moves the funds to the merchant","Yes, but only once clearing has worked out obligations","No, authorized payments are always cancelled later","Not yet; funds may be reserved, but nothing has moved"],"correct":3,"explanation":"Authorization approves the payment and may reserve funds. Only settlement moves the money, after clearing has worked out the obligations."},
    {"section":"Authorization, clearing and settlement","question":"Which statement about the three steps is false?","options":["Authorization approves a transaction and may reserve funds","Clearing moves the money between settlement accounts","Clearing works out obligations between institutions","Settlement moves money to discharge the obligations"],"correct":1,"explanation":"Clearing only exchanges details and calculates obligations. Moving the money is settlement, usually through settlement accounts at the central bank."},
    {"section":"Settlement concepts","question":"Under net settlement, what single transfer settles this cycle?","options":["Bank A pays Bank B 200.00","Bank B pays Bank A 200.00","Bank A pays Bank B 800.00","A pays B 500.00 and B pays A 300.00"],"correct":0,"explanation":"Net settlement offsets the obligations: A owes 500 and is owed 300, so only the 200 difference moves from A to B. Two separate transfers would be gross settlement.","code":"Settlement cycle 14:00\nPayments cleared in this cycle:\n  Bank A -> Bank B   500.00\n  Bank B -> Bank A   300.00\nSettlement method: net"},
    {"section":"Settlement concepts","question":"Three banks clear these payments. What is Bank A's net position?","options":["A receives 200.00","A pays 500.00","A pays 300.00","A pays 700.00"],"correct":2,"explanation":"A sends 400 + 100 = 500 and receives 150 + 50 = 200, so it pays a net 300. (B receives 100 and C receives 200, which balances.)","code":"Cleared payments, cycle 3\n  A -> B   400.00\n  B -> C   250.00\n  C -> A   150.00\n  A -> C   100.00\n  B -> A    50.00"},
    {"section":"Settlement concepts","question":"Which bank has nothing to pay or receive under net settlement?","options":["Bank A","Bank C","Bank B","None; every bank still settles something"],"correct":1,"explanation":"C sends 200 and receives 200, so its net is zero. A pays a net 100 to B, and that single 100 is all net settlement has to move.","code":"Cleared payments, cycle 5\n  A -> B   1,000.00\n  B -> A     900.00\n  B -> C     200.00\n  C -> B     200.00\nGross settlement would move 2,300.00 in four transfers"},
    {"section":"Settlement concepts","question":"What can the payment system do with the request at 10:40?","options":["Reverse it, as it's still within the same day","Reverse it, as run 4 has not started yet","Remove it from run 3 and re-run that settlement","Nothing; P-77 has reached finality in run 3"],"correct":3,"explanation":"Finality is the point after which a settled payment can't be reversed by the system. P-77's run is final, so the time of day or the next run makes no difference.","code":"10:02  Payment P-77 settled in settlement run 3\n10:02  Run 3 status: FINAL\n10:40  Sending bank asks the system to reverse P-77\n10:41  Next settlement run (run 4) is due at 12:00\n       P-77 amount: 9,500.00"},
    {"section":"Settlement concepts","question":"A payment is submitted at 11:50. Which settlement run will it be in?","options":["Run 1, 09:00","Run 2, 12:00","Run 3, 15:00","The next day's 09:00 run"],"correct":2,"explanation":"Run 2's cut-off is 11:45, so a payment at 11:50 misses it and goes into the next run in the cycle schedule, Run 3 at 15:00.","code":"Settlement cycle schedule\n  Run 1   09:00\n  Run 2   12:00\n  Run 3   15:00\nCut-off: 15 minutes before each run\nPayment submitted: 11:50"},
    {"section":"Settlement concepts","question":"Which step in this job doesn't belong to end-of-day processing?","options":["Step 2","Step 3","Step 1","Step 5"],"correct":0,"explanation":"End-of-day batch jobs close the day, post interest and fees and produce reports. Approving card payments is authorization, which happens when each payment is made.","code":"EOD job  2026-03-04\n  step 1  close the business day\n  step 2  approve pending card authorizations\n  step 3  post interest\n  step 4  post fees\n  step 5  produce reports"},
    {"section":"What reconciliation compares","question":"Which field breaks the match between these two records?","options":["id","amount","date","status"],"correct":3,"explanation":"Records must match on identifier, amount, date and status. Here the id, amount and date agree, but the ledger says SETTLED while the processor still says PENDING.","code":"Field       Ledger         Processor report\nid          TX-9001        TX-9001\namount      250.00         250.00\ndate        2026-03-04     2026-03-04\nstatus      SETTLED        PENDING"},
    {"section":"What reconciliation compares","question":"Which of the lesson's three comparisons is this recon job doing?","options":["Bank statement against the ledger for the account","Settlement report against expected obligations","Processor report against the ledger entries","Ledger against last month's closing ledger"],"correct":1,"explanation":"The job checks what actually settled against the obligation clearing worked out, which is the settlement report vs expected obligations comparison.","code":"Job: recon-0312\nSource A: clearing house figure  \"Bank owes 18,400.00 this cycle\"\nSource B: settlement report      \"18,400.00 debited from\n          settlement account at the central bank\"\nMatch on: id, amount, date, status"},
    {"section":"What reconciliation compares","question":"The totals agree. Is this reconciliation finished?","options":["No, each record must match on id and amount","Yes, the totals agree so every record matches","Yes, since nothing is missing from either side","No, the totals should differ by the fees"],"correct":0,"explanation":"Matching is per record. TX-1 and TX-2 each have different amounts in the two sources; the errors just happen to cancel out in the totals.","code":"Ledger              Processor report\nTX-1   100.00       TX-1    50.00\nTX-2    50.00       TX-2   100.00\n-------------       -------------\nTotal  150.00       Total  150.00"},
    {"section":"What reconciliation compares","question":"Statement vs ledger for the same account. Which item breaks the match?","options":["DEP-11, as the closing balances differ","PAY-31, as it's in a different order","FEE-02, on the statement but not the ledger","None, a 12.00 gap is within tolerance"],"correct":2,"explanation":"FEE-02 appears on the bank statement but was never recorded in the ledger, which is exactly the 12.00 closing-balance gap.","code":"Bank statement 2026-03-04        Ledger 2026-03-04\nDEP-11   +500.00                 DEP-11   +500.00\nFEE-02    -12.00                 PAY-31   -200.00\nPAY-31   -200.00\nClosing   288.00                 Closing   300.00"},
    {"section":"What reconciliation compares","question":"A matching rule compares only amount and date. What does the lesson say it should also compare?","options":["Currency and branch","Identifier and status","Customer name and email","Channel and time zone"],"correct":1,"explanation":"Each record should match on identifier, amount, date and status. Without identifier and status, different payments of the same amount could be paired."},
    {"section":"What reconciliation compares","question":"The processor settled a payment that never reached the ledger. Which comparison catches it?","options":["Bank statement against last month's statement","Settlement report against the interest postings","Ledger against the customer's own records","Processor report against the ledger"],"correct":3,"explanation":"Comparing the processor's report with the ledger shows any item the processor has but the ledger lacks."},
    {"section":"Suspense accounts","question":"What is still in suspense and needs clearing?","options":["1,895.00 across three items","1,820.00 across two items","395.00 across two items","0.00, everything is cleared"],"correct":2,"explanation":"CR-8812 went in and was allocated out, leaving CR-8840 (320.00) and CR-8901 (75.00) = 395.00, both still to be investigated and cleared.","code":"Suspense account 2290\n03-01  CR-8812  +1,500.00   beneficiary account not found\n03-02  CR-8840    +320.00   reference missing\n03-03  CR-8812  -1,500.00   allocated to account 0099-1243\n03-04  CR-8901     +75.00   amount mismatch"},
    {"section":"Suspense accounts","question":"Which item in this ageing report breaks the lesson's rule?","options":["SU-3","SU-1","SU-2","SU-4"],"correct":0,"explanation":"Items in suspense must be resolved and cleared, not left there. SU-3 is being parked with no action, which is exactly what suspense must not be used for.","code":"Suspense ageing report\nitem   age (days)   amount     note\nSU-1        2        40.00     investigating, owner: ops-1\nSU-2        5       910.00     sender contacted\nSU-3      210        65.00     parked, no action planned\nSU-4        1        12.50     awaiting reference"},
    {"section":"Suspense accounts","question":"What is wrong with this month-end proposal?","options":["Nothing; this is how suspense is cleared","It should move the 395.00 to equity instead","Suspense items can only be cleared at year end","The items need investigating and resolving first"],"correct":3,"explanation":"Clearing suspense means resolving each item, not booking it away as income. The amounts belong somewhere and must be investigated.","code":"Month-end close checklist\n- Suspense balance: 395.00 (2 items, not investigated)\n- Proposal: move the 395.00 to fee income\n- Then mark the suspense account as cleared\n- Owner: finance"},
    {"section":"Suspense accounts","question":"Which statement about suspense accounts is false?","options":["They let the books balance during an investigation","An item counts as resolved once it's in suspense","They hold amounts that can't yet be matched","Each item in suspense must eventually be cleared"],"correct":1,"explanation":"Suspense is a temporary holding place. Posting an item there doesn't resolve it; it still has to be investigated and cleared."},
    {"section":"Common discrepancies","question":"What kind of discrepancy is TX-12?","options":["Unmatched transaction","Missing transaction","Duplicate transaction","Timing difference"],"correct":0,"explanation":"TX-12 is in both records but with different amounts, which is an unmatched transaction.","code":"Ledger                 Processor report\nTX-11   100.00         TX-11   100.00\nTX-12    60.00         TX-12    66.00\nTX-13    25.00         TX-13    25.00\nMatched on: id, date, status (all agree)"},
    {"section":"Common discrepancies","question":"The ledger is too high. By how much, and why?","options":["80.00, TX-21 is missing at the processor","140.00, the processor is missing items","80.00, TX-21 is recorded twice","15.00, TX-23 is in a different order"],"correct":2,"explanation":"The ledger totals 220.00 and the processor 140.00. The 80.00 gap is the second TX-21, a duplicate recorded twice in the ledger.","code":"Ledger 2026-03-04            Processor report 2026-03-04\nTX-21   80.00                TX-21   80.00\nTX-22   45.00                TX-22   45.00\nTX-21   80.00                TX-23   15.00\nTX-23   15.00"},
    {"section":"Common discrepancies","question":"Which discrepancy is TX-31?","options":["Unmatched, because the dates differ","Timing difference caused by the cut-off","Missing from the 03-04 processor report","Duplicate across the two daily reports"],"correct":1,"explanation":"Both records are correct; the 23:58 payment fell after the processor's 23:00 cut-off and so landed on the next day's report. That is a timing difference.","code":"Ledger      posted 2026-03-04 23:58   TX-31   300.00\nProcessor   report 2026-03-05         TX-31   300.00\nProcessor daily cut-off: 23:00\nBoth amounts and statuses are correct\nNo other TX-31 record exists in either source"},
    {"section":"Common discrepancies","question":"How many of these items need a correcting entry?","options":["2","4","5","3"],"correct":3,"explanation":"TX-43 (wrong amount), TX-44 (duplicate) and TX-45 (missing) need correcting. TX-41 matches and TX-42 is a timing difference that clears itself.","code":"TX-41  matches in ledger and processor\nTX-42  50.00 in ledger today, in processor's next-day file (cut-off)\nTX-43  ledger 7.00, processor 70.00 (receipt shows 70.00)\nTX-44  recorded twice in the ledger\nTX-45  in the processor report, not in the ledger"},
    {"section":"Common discrepancies","question":"What kind of discrepancy is TX-51?","options":["Duplicate transaction","Missing transaction","Unmatched transaction","Timing difference"],"correct":2,"explanation":"The transaction is in both records but the references differ, which the lesson classes as an unmatched transaction.","code":"Field      Ledger        Processor report\nid         TX-51         TX-51\namount     120.00        120.00\ndate       2026-03-04    2026-03-04\nreference  INV-778       INV-787"},
    {"section":"Common discrepancies","question":"After the two known items, how much of the difference is unexplained?","options":["0.00","25.00","40.00","65.00"],"correct":0,"explanation":"The gap is 1,240 - 1,175 = 65.00. The duplicate TX-61 explains 40.00 and TX-62 explains 85 - 60 = 25.00, so 40 + 25 = 65 leaves nothing unexplained.","code":"Ledger total       1,240.00\nProcessor total    1,175.00\nKnown items:\n  TX-61  in the ledger twice (40.00 each)\n  TX-62  ledger 85.00, processor 60.00"},
    {"section":"Common discrepancies","question":"Which statement about discrepancy types is false?","options":["A missing transaction is in one record but not the other","A duplicate is the same transaction recorded twice","A timing difference involves two correct records","An unmatched transaction is in only one of the records"],"correct":3,"explanation":"An unmatched transaction is in both records but with different amounts, dates or references. A record that's in only one source is a missing transaction."},
    {"section":"Common discrepancies","question":"The same items show up every night as late in the processor file and clear the next morning. What is the best response?","options":["Post a correcting entry for each item every night","Treat them as timing differences and confirm they clear","Delete them from the ledger until they reappear","Park them in suspense permanently to avoid noise"],"correct":1,"explanation":"Correct records that land on different days because of cut-offs are timing differences. They don't need correcting entries, just confirmation that they match the next day."},
    {"section":"Exception resolution","question":"What should replace step 2 in this exception log?","options":["Investigate the sources, then post a correction","Edit the processor's figure to 7.00 instead","Delete TX-43 from both records and re-run","Move the 63.00 difference to fee income"],"correct":0,"explanation":"Resolution means investigating the source records, finding the cause and correcting the right record with proper entries, not editing figures in place. The resolution should then be documented.","code":"EXC-204  TX-43 amount mismatch (ledger 7.00, processor 70.00)\n  1  Identified in the daily recon\n  2  Ledger amount edited from 7.00 to 70.00\n  3  Exception closed\n  Cause recorded: none"},
    {"section":"Exception resolution","question":"Put these exception steps in the order the lesson gives.","options":["C, A, E, D, B","C, E, D, A, B","C, E, A, D, B","E, C, A, D, B"],"correct":2,"explanation":"The lesson's order is identify, investigate the source records, find the cause, correct the right record, then document the resolution.","code":"A  Find the cause\nB  Document the resolution\nC  Identify the exception\nD  Correct the right record with proper entries\nE  Investigate the source records"},
    {"section":"Exception resolution","question":"Which step comes immediately before correcting the right record?","options":["Identifying the exception","Finding the cause","Documenting the resolution","Investigating the source records"],"correct":1,"explanation":"Identify, investigate the sources, find the cause, then correct the right record and document what was done. You can't know which record is wrong until the cause is found."},
    {"section":"Exception resolution","question":"The same duplicate exception recurs daily. Each is corrected properly, but no one records what was found. Which step is skipped?","options":["Identifying the exception","Investigating the source records","Correcting the right record","Documenting the resolution"],"correct":3,"explanation":"Documenting the resolution is the last step. Without it there is no record of the cause, so the recurring problem is never prevented."},
    {"section":"Practical: reconcile three reports","question":"Which record is most likely wrong for TX-82?","options":["The processor report, as it dropped it","The settlement report, as it's the last step","The ledger, as no other source has it","None, a missing item needs no decision"],"correct":2,"explanation":"TX-82 exists only in the ledger; neither the processor nor settlement has it. The ledger entry is the odd one out and should be investigated as the likely wrong record.","code":"         Ledger    Processor   Settlement\nTX-81    200.00    200.00      200.00\nTX-82    150.00    -           -\nTX-83     90.00     90.00       90.00\nTX-84     60.00     60.00       60.00"},
    {"section":"Practical: reconcile three reports","question":"What correcting entry fixes TX-91?","options":["Add 50.00 to the ledger with a correcting entry","Change the processor report to 450.00","Reduce the settlement report by 50.00","Delete TX-91 from all three reports"],"correct":0,"explanation":"Three sources agree on 500.00, so the ledger is the wrong record. It is fixed with a correcting entry for the 50.00 difference, not by changing the other reports.","code":"         Ledger    Processor   Settlement\nTX-91    450.00    500.00      500.00\nCard receipt for TX-91:  500.00\nCustomer was charged:    500.00\nMerchant was paid:       500.00"},
    {"section":"Practical: reconcile three reports","question":"The settlement report total is lower than the processor items. Which item is probably missing from it?","options":["TX-81","TX-83","TX-85","TX-84"],"correct":3,"explanation":"405.00 - 350.00 = 55.00, which matches TX-84 exactly. Its absence from the settlement report is the item to investigate.","code":"Processor report items          Settlement report\nTX-81   200.00                  Total settled: 350.00\nTX-83    90.00\nTX-84    55.00\nTX-85    60.00\nProcessor total: 405.00"},
    {"section":"Practical: reconcile three reports","question":"In the practical, what do you produce once you've decided which record is wrong?","options":["A new processor report","The correcting entries","A suspense write-off","A chargeback request"],"correct":1,"explanation":"The practical asks you to find the discrepancies, decide which record is wrong in each case and write the correcting entries."},
  ] as SeedQuestion[]).map(retireAt([1,9,17,18,19,28,31,33,35,37,40,43,46,47,49])),
};
