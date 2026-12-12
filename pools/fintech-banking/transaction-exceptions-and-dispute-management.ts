import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "transaction-exceptions-and-dispute-management",
  "idPrefix": "fin.exceptions",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why does handling failed transactions correctly matter?",
      "options": ["Failed transactions never happen in practice", "Only regulators care about how they're handled", "Most complaints are about failed transactions", "It only affects how the bank is marketed"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An API timed out after debiting an account. What should you do before retrying?",
      "options": [
        "Retry immediately",
        "Debit again",
        "Check the real status",
        "Close the account"
      ],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer was debited but the recipient never got the money. What's your job?",
      "options": ["Tell them to wait, however long it takes", "Debit them again to push the payment through", "Ignore it until the recipient complains", "Investigate where the transaction stopped"],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "A payment refused for insufficient funds is what?",
      "options": [
        "Pending",
        "Stuck",
        "Completed",
        "Declined"
      ],
      "correct": 3,
      "explanation": "Declined."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "A request with invalid account details is what?",
      "options": [
        "Rejected or failed",
        "Declined for funds",
        "Pending",
        "Completed"
      ],
      "correct": 0,
      "explanation": "Invalid details."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "What is a pending transaction?",
      "options": ["One that has completed successfully", "One that was declined by the bank", "One waiting for processing or confirmation", "One that was deleted from the system"],
      "correct": 2,
      "explanation": "Pending."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "What does 'stuck' mean?",
      "options": ["Completed successfully after a delay", "Declined by the receiving bank", "Refunded to the customer in full", "Pending far longer than expected"],
      "correct": 3,
      "explanation": "Stuck."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "Which status needs active investigation rather than patience?",
      "options": [
        "Completed",
        "Declined",
        "Stuck",
        "Refunded"
      ],
      "correct": 2,
      "explanation": "Investigate."
    },
    {
      "section": "Technical failures",
      "question": "What makes a network timeout dangerous?",
      "options": ["It always means the request failed", "It always means the request succeeded", "The caller can't tell if it was processed", "It deletes data on both sides"],
      "correct": 2,
      "explanation": "Unknown outcome."
    },
    {
      "section": "Technical failures",
      "question": "What is a duplicate transaction?",
      "options": ["The same instruction processed twice, often after a retry", "Two different customers paying the same merchant", "A refund for an earlier purchase", "A reversal of an earlier transfer"],
      "correct": 0,
      "explanation": "Duplicate."
    },
    {
      "section": "Technical failures",
      "question": "What is a partial failure?",
      "options": ["A small payment that's under the usual limit", "One step worked and another didn't, e.g. debit only", "A card that's been declined at the till", "A payment that fully succeeded after a retry"],
      "correct": 1,
      "explanation": "Partial."
    },
    {
      "section": "Technical failures",
      "question": "What should happen after a timeout before trying again?",
      "options": [
        "Check the transaction's actual status",
        "Retry three times immediately",
        "Assume it failed",
        "Assume it succeeded"
      ],
      "correct": 0,
      "explanation": "Check status."
    },
    {
      "section": "Technical failures",
      "question": "A retry after a timeout charged the customer twice. What went wrong?",
      "options": ["The customer's card had been cloned by fraudsters", "The original succeeded; the retry wasn't guarded", "The bank went bust in the middle of the retry", "Interest was posted twice to the account by mistake"],
      "correct": 1,
      "explanation": "Duplicate via retry."
    },
    {
      "section": "Technical failures",
      "question": "A debit posted but the credit to the recipient failed. Which failure type?",
      "options": [
        "Timeout only",
        "Partial failure",
        "Declined",
        "Duplicate"
      ],
      "correct": 1,
      "explanation": "Partial."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "How are mistakes in financial records corrected?",
      "options": ["With new entries, keeping the audit trail", "By editing the original record in place", "By deleting the wrong records entirely", "By ignoring them until month end"],
      "correct": 0,
      "explanation": "Never edit."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "What is a refund?",
      "options": ["Deleting the original payment from the ledger", "Returning funds as a new, linked transaction", "A card decline at the point of sale", "A new loan issued to the customer"],
      "correct": 1,
      "explanation": "Refund."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "What is a reversal?",
      "options": ["A new deposit into the account", "Offsetting an earlier transaction", "A new card issued to the customer", "A fee charged for the transaction"],
      "correct": 1,
      "explanation": "Reversal."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "What is a compensating transaction?",
      "options": ["A transaction deleted from the ledger", "A duplicate of the original transaction", "A new transaction undoing an earlier one", "A balance inquiry made by the customer"],
      "correct": 2,
      "explanation": "Compensating."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "When is a compensating transaction used?",
      "options": ["Never — records are always edited", "Only for cash deposits at branches", "Only for payments made on weekends", "When the original can't simply be deleted"],
      "correct": 3,
      "explanation": "Use."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "Can a refund be partial?",
      "options": [
        "Yes",
        "No, always full",
        "Only for credit cards",
        "Only cross-border"
      ],
      "correct": 0,
      "explanation": "Partial refunds."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "Why not just delete a wrong transaction?",
      "options": ["It's slower than adding a new entry", "Databases aren't able to delete rows", "It's fine to delete wrong transactions", "Deleting breaks the audit trail"],
      "correct": 3,
      "explanation": "Audit trail."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "What is a dispute?",
      "options": [
        "A bank merger",
        "A refund issued by a merchant",
        "A customer challenging a transaction",
        "A fee"
      ],
      "correct": 2,
      "explanation": "Dispute."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "For cards, what can an upheld dispute lead to?",
      "options": ["A new account opened for the customer", "A loan offered to cover the amount", "Nothing beyond a written apology", "A chargeback under network rules"],
      "correct": 3,
      "explanation": "Chargeback."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Which evidence might be used in a dispute?",
      "options": ["The customer's horoscope for that day", "Photos of the branch where it happened", "Receipts, delivery proof and communications", "Nothing — disputes need no evidence"],
      "correct": 2,
      "explanation": "Evidence."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Do disputes have time limits?",
      "options": ["No — disputes can be raised at any time", "Yes, evidence must be provided within set limits", "Only for cash withdrawals at ATMs", "Only for international wire transfers"],
      "correct": 1,
      "explanation": "Time limits."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Where do transactions the system can't resolve automatically go?",
      "options": ["The trash, so they're cleaned up", "Exception queues for operations staff", "The customer's email inbox", "The bank's equity account"],
      "correct": 1,
      "explanation": "Queues."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "What does each exception queue item need?",
      "options": ["Only the amount of the failed transaction", "A marketing tag for follow-up offers to send", "Nothing beyond a single reference number", "Context to investigate, an owner and an audit trail"],
      "correct": 3,
      "explanation": "Item needs."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "How should customers be kept informed during an exception?",
      "options": ["Not at all until it's fully resolved", "With guesses about what probably happened", "Only after a year, once it's closed", "With accurate, honest status updates"],
      "correct": 3,
      "explanation": "Communication."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Why must manual interventions be audited?",
      "options": ["To slow staff down so they act carefully", "So every action on customer money can be reviewed", "It's optional, depending on the team", "It's decoration for the quarterly report"],
      "correct": 1,
      "explanation": "Accountability."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "In the missing-transfer practical, which records do you check?",
      "options": ["Status, ledger entries, rail records and settlement", "Only the app screen that the customer saw", "The customer's own personal diary entries", "Only the amount of the missing transfer"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "Which actions might you decide on in the practical?",
      "options": ["Debit the customer again to retry", "Wait, trace, reverse or refund", "Close the bank's payment channel", "Ignore it until the next audit"],
      "correct": 1,
      "explanation": "Options."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "What do you write at the end of the practical?",
      "options": [
        "A marketing email",
        "A new contract",
        "The customer update",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Communication."
    },
    {
      "section": "Failed, declined, pending and stuck",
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
      "section": "Technical failures",
      "question": "Which practice prevents a retry from charging twice?",
      "options": ["Retrying faster so the first one is overtaken", "Checking status first and using idempotency", "Disabling logs so duplicates aren't recorded", "Raising the customer's transaction limits"],
      "correct": 1,
      "explanation": "Prevention."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "A $40 refund on an $100 purchase is what?",
      "options": [
        "A chargeback",
        "A partial refund",
        "A reversal of the whole payment",
        "A duplicate"
      ],
      "correct": 1,
      "explanation": "Partial."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Refund vs chargeback: which is decided under card network rules after a dispute?",
      "options": [
        "Refund",
        "Chargeback",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Network rules."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "An exception item has no owner. What's the risk?",
      "options": [
        "It resolves faster",
        "It may never be resolved",
        "No risk",
        "It closes the account"
      ],
      "correct": 1,
      "explanation": "Ownership."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "A transfer has been pending for three days on a same-day rail. What is it?",
      "options": [
        "Completed",
        "Stuck",
        "Declined",
        "Refunded"
      ],
      "correct": 1,
      "explanation": "Stuck."
    },
    {
      "section": "Technical failures",
      "question": "Why are partial failures especially dangerous?",
      "options": ["They're always harmless once logged", "Money can leave one account without arriving", "They increase the interest paid on balances", "They delete the customer's accounts"],
      "correct": 1,
      "explanation": "Imbalance."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "A transfer failed after the debit posted. What corrects it?",
      "options": ["Deleting the debit row from the ledger", "Charging a fee to cover the failure", "A compensating credit to the payer", "Ignoring it until the customer complains"],
      "correct": 2,
      "explanation": "Compensate."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Who decides a card dispute's outcome?",
      "options": ["The customer alone, based on their story", "The merchant alone, based on their records", "The card network's rules, using both banks' evidence", "SWIFT, based on the message history"],
      "correct": 2,
      "explanation": "Rules."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "The ledger shows the debit, and the rail shows the payment was rejected by the receiving bank. What's the likely action?",
      "options": ["Return the funds and explain why to the customer", "Debit the customer again to retry it", "Wait forever for the payment to arrive", "Close the customer's account"],
      "correct": 0,
      "explanation": "Rejected payment."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer disputes a card charge. What does your work involve?",
      "options": ["Deleting the charge from the statement", "Gathering the evidence for a chargeback", "Ignoring the customer until they give up", "Raising the customer's card fees"],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Why should status updates to customers be honest even when the news is bad?",
      "options": ["Accurate news builds trust and sets expectations", "Customers don't really care about updates", "Honesty is optional when news is bad", "It slows down processing of the exception"],
      "correct": 0,
      "explanation": "Trust."
    },
    {
      "section": "Technical failures",
      "question": "The other side processed a request but the reply was lost. Which failure is this?",
      "options": [
        "A decline",
        "A chargeback",
        "A refund",
        "A network timeout"
      ],
      "correct": 3,
      "explanation": "Lost reply."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "Which correction leaves both the original and the correcting entry in the records?",
      "options": ["Only deletion of the wrong entries", "All of them: refunds, reversals and compensating transactions", "None of them — every correction edits the original record", "Only editing the original amount in place"],
      "correct": 1,
      "explanation": "Audit trail."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "Insufficient funds and invalid details: which leads to a decline and which to a rejection?",
      "options": ["Insufficient funds: declined; bad details: rejected", "Both lead to the transaction being declined", "Both lead to the transaction being rejected", "Neither — both are silently ignored by banks"],
      "correct": 0,
      "explanation": "Causes."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "What can a merchant do when a chargeback is raised?",
      "options": [
        "Nothing ever",
        "Charge the customer again",
        "Close the network",
        "Respond with evidence"
      ],
      "correct": 3,
      "explanation": "Response."
    },
    {
      "section": "Technical failures",
      "question": "Name the three technical failure types in the lesson.",
      "options": ["Declines, refunds and fees on the account", "Gross, net and final settlement", "Timeouts, duplicates and partial failures", "KYC, AML and CTF checks"],
      "correct": 2,
      "explanation": "Three types."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Which staff typically work exception queues?",
      "options": [
        "Operations staff",
        "Marketing",
        "Customers",
        "Card networks"
      ],
      "correct": 0,
      "explanation": "Operations."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"A customer calls about this transfer. What is the right first move?","options":["Investigate where TR-3301 stopped first","Debit the payer again to push it through","Tell the customer it must have arrived","Close the case, as the debit was posted"],"correct":0,"explanation":"The customer was debited but the recipient has nothing. The job is to investigate where the transaction stopped before deciding what to do.","code":"Transfer TR-3301   1,200.00   same-day rail\n03-02 10:01  debit posted to payer account\n03-02 10:01  sent to payment rail\n-- no further events --\n03-04 09:00  recipient says nothing has arrived"},
    {"section":"Why should you know this?","question":"The payments API timed out. What should the client do next?","options":["Retry the POST, since the call timed out","Mark T-77 failed and tell the customer so","Check T-77's real status before any retry","Credit 300.00 back, as the call failed"],"correct":2,"explanation":"After a timeout the caller doesn't know if the request was processed (here the balance suggests it was). Check the actual status before retrying, or risk a duplicate.","code":"10:00:00  POST /transfers  id=T-77  amount=300.00\n10:00:30  timeout, no response received\nPayer balance before the call:  1,000.00\nPayer balance now:                700.00\nT-77 status: unknown to the client"},
    {"section":"Why should you know this?","question":"A customer disputes a card charge saying the parcel never came. Which evidence is most useful to the merchant?","options":["The customer's credit score at the time","Proof of delivery to the customer's address","The bank's current interest rates","The expiry date printed on the card"],"correct":1,"explanation":"Disputes are decided on evidence such as receipts, delivery proof and communications. Delivery proof answers an \"item not received\" claim directly."},
    {"section":"Failed, declined, pending and stuck","question":"Which transaction needs active investigation?","options":["A1","A2","A3","A4"],"correct":3,"explanation":"A4 has been pending far longer than its same-day rail should take, so it's stuck and needs investigation. A3 is simply pending within its normal window.","code":"id   submitted          rail expects      now / response\nA1   today 09:00        instant           INSUFFICIENT_FUNDS\nA2   today 09:05        instant           ACCOUNT_NUMBER_INVALID\nA3   today 09:30        within 2 hours    no response yet (it's 10:00)\nA4   3 days ago         same day          no response yet"},
    {"section":"Failed, declined, pending and stuck","question":"In the same table, which transaction is rejected or failed?","options":["A1","A3","A2","A4"],"correct":2,"explanation":"Invalid account details make the request itself invalid, so A2 is rejected or failed. A1 was declined at authorization for insufficient funds.","code":"id   submitted          rail expects      now / response\nA1   today 09:00        instant           INSUFFICIENT_FUNDS\nA2   today 09:05        instant           ACCOUNT_NUMBER_INVALID\nA3   today 09:30        within 2 hours    no response yet (it's 10:00)\nA4   3 days ago         same day          no response yet"},
    {"section":"Failed, declined, pending and stuck","question":"Will resending this exact request succeed?","options":["No, the account details must be fixed first","Yes, failed requests usually pass on a retry","Yes, once the payer has enough funds","No, it's stuck and must wait for the rail"],"correct":0,"explanation":"This is a rejected/failed request: it was invalid. Sending the same invalid details again will fail again; the details have to be corrected.","code":"POST /transfers\n{ \"amount\": 150.00, \"to_account\": \"12-34-5X\" }\n\nResponse received\n{ \"status\": \"FAILED\", \"reason\": \"INVALID_ACCOUNT_DETAILS\" }"},
    {"section":"Failed, declined, pending and stuck","question":"The overnight monitor prints this. Which items should go to investigation?","options":["All 123 pending items","Only the 118 newest items","The 2 items at 1-10 minutes","The 3 items pending over 24 hours"],"correct":3,"explanation":"Stuck means pending far longer than expected. Payments a day old on an instant rail are stuck; the rest are still ordinary pending items.","code":"Instant-rail payments still PENDING\n  pending under 1 minute       118 items\n  pending 1-10 minutes           2 items\n  pending over 24 hours          3 items\nInstant rail normally completes within seconds"},
    {"section":"Failed, declined, pending and stuck","question":"What is wrong with what the app shows?","options":["Nothing; declined payments start as pending","It should say declined; nothing is waiting","It should say stuck, as no funds moved","It should say failed, as the request was invalid"],"correct":1,"explanation":"The authorization was refused for insufficient funds, so the payment is declined. Pending means waiting for processing, which isn't the case here.","code":"Authorization response for card payment CP-12\n  result: DECLINED\n  reason: INSUFFICIENT_FUNDS\nApp screen shown to customer:\n  \"Payment pending - waiting for confirmation\""},
    {"section":"Failed, declined, pending and stuck","question":"Which statement about payment statuses is false?","options":["A declined payment stays pending until funds arrive","A declined payment was refused at authorization","A pending payment is waiting for processing","A stuck payment has been pending far too long"],"correct":0,"explanation":"Declined is a final refusal at authorization. It doesn't wait for funds; the customer would have to make a new payment."},
    {"section":"Technical failures","question":"How much has the customer been charged in total?","options":["250.00, the retry replaced the first payment","0.00, the first payment timed out","500.00, since P-501 went through as well","250.00, then 250.00 is refunded on its own"],"correct":2,"explanation":"The first payment did complete despite the timeout, and the retry without a status check created a second one: a duplicate, 500.00 in total.","code":"10:00:00  POST /payments  ref=P-501  amount=250.00\n10:00:30  timeout\n10:00:31  POST /payments  ref=P-502  amount=250.00   (retry, fresh ref)\n10:00:32  201 Created  P-502\n11:15:00  status check: P-501 = COMPLETED"},
    {"section":"Technical failures","question":"What is the state after this run?","options":["Both accounts are unchanged","The payer is down 400.00 and the payee got nothing","The payee has 400.00 and the payer is unchanged","The transfer is complete but not yet marked"],"correct":1,"explanation":"The debit succeeded and the credit didn't. That is a partial failure: money left one account without arriving in the other.","code":"Transfer T-5   400.00\n  step 1  debit payer      OK\n  step 2  credit payee     ERROR  database unavailable\n  step 3  mark COMPLETED   skipped\n  no further steps ran"},
    {"section":"Technical failures","question":"What does the status check in this retry logic prevent?","options":["A decline for insufficient funds","A partial failure inside the receiving bank","The payment getting stuck on the rail","A duplicate when the first call did go through"],"correct":3,"explanation":"After a timeout the first request may have succeeded. Checking the real status first stops a retry from processing the same instruction twice.","code":"def on_timeout(ref):\n    status = get_status(ref)\n    if status == \"COMPLETED\":\n        return\n    if status == \"NOT_FOUND\":\n        resend(ref)"},
    {"section":"Technical failures","question":"What does this ledger extract show?","options":["A partial failure; 75.00 never left","A duplicate; 150.00 too much was debited","A duplicate; 75.00 too much was debited","A timeout; nothing was actually debited"],"correct":2,"explanation":"The same instruction I-900 was processed twice. The customer meant to pay 75.00 once, so 75.00 extra was debited.","code":"time       type    amount   account   instruction\n10:00:02   DEBIT    75.00   acc-310   I-900\n10:00:41   DEBIT    75.00   acc-310   I-900\nCustomer made one payment of 75.00\nBalance moved from 500.00 to 350.00"},
    {"section":"Technical failures","question":"What does the caller know at 14:00:30?","options":["Nothing; it can't tell whether it was processed","That the request failed and can be resent","That the request succeeded at 14:00:02","That the partner bank never received it"],"correct":0,"explanation":"In a network timeout the caller doesn't know whether the other side processed the request. Here it did, but the caller can only find out by checking the status.","code":"Caller log\n  14:00:00  request sent to partner bank\n  14:00:30  timeout, no reply\nPartner bank log (seen later)\n  14:00:01  received; 14:00:02  processed OK; reply sent"},
    {"section":"Technical failures","question":"Which statement about technical failures is false?","options":["A timeout leaves the caller unsure of the outcome","Duplicates often follow a retry after a timeout","A partial failure can be a debit with no credit","A timeout means the other side never processed it"],"correct":3,"explanation":"A timeout only means no reply arrived in time. The other side may well have processed the request, which is why you check status before retrying."},
    {"section":"Technical failures","question":"According to the lesson, duplicate transactions often come from what?","options":["A decline for insufficient funds at authorization","A retry of an instruction already processed","A partial refund linked to the original payment","A dispute raised by the customer on the charge"],"correct":1,"explanation":"A duplicate is the same instruction processed twice, often after a retry where the first attempt had actually succeeded."},
    {"section":"Refunds, reversals and compensating transactions","question":"What has the customer paid in total for P-10 after these entries?","options":["45.00","75.00","120.00","0.00"],"correct":0,"explanation":"Two partial refunds total 75.00, so the customer has paid 120.00 - 75.00 = 45.00. Each refund is a new linked transaction; P-10 itself is unchanged.","code":"P-10   purchase                       120.00\nR-1    refund linked to P-10          -30.00\nR-2    refund linked to P-10          -45.00\nAll three records stay in the ledger\nNo other entries are linked to P-10"},
    {"section":"Refunds, reversals and compensating transactions","question":"What is wrong with this fix?","options":["Nothing; zeroing the amount fixes the balance","It should delete TX-88 rather than zero it","It edits the record; a new offsetting entry is needed","It should set the amount to -500.00 instead"],"correct":2,"explanation":"Financial records are never edited or deleted to fix mistakes. A new entry (here a reversal) should offset TX-88 so the audit trail stays complete.","code":"-- TX-88 was posted to the wrong account (500.00)\n-- ops fix applied on 2026-03-05:\nUPDATE transactions\nSET amount = 0\nWHERE id = 'TX-88';"},
    {"section":"Refunds, reversals and compensating transactions","question":"What is acct-1's net effect from these entries, and what stays in the records?","options":["0.00, with TX-88 removed by TX-95","0.00, with both TX-88 and TX-95 kept","500.00 debit, as TX-88 still exists","1,000.00 credit, from the two entries"],"correct":1,"explanation":"The reversal offsets the original, so the net effect is zero, and both entries remain so the audit trail shows the mistake and its correction.","code":"TX-88   DEBIT   acct-1   500.00   posted in error\nTX-95   CREDIT  acct-1   500.00   reversal of TX-88\nRecords before fix: 1\nRecords after fix:  2\nNo other entries on acct-1 that day"},
    {"section":"Refunds, reversals and compensating transactions","question":"What should ops-4 have done instead?","options":["Edited TX-120's amount down to 0.00","Deleted TX-119 instead of TX-120","Left the duplicate as is and closed it","Posted a new entry offsetting TX-120"],"correct":3,"explanation":"Records are corrected with new entries, never deleted. A reversal offsetting the duplicate TX-120 fixes the balance and keeps the audit trail complete.","code":"Audit log\n10:02  ops-4  DELETE ledger_entry TX-120\n       amount: 60.00\n       reason: \"duplicate of TX-119\"\n10:03  ops-4  closed exception EXQ-55"},
    {"section":"Refunds, reversals and compensating transactions","question":"Which statement about correcting transactions is false?","options":["A refund can return all or part of the funds","A reversal offsets an earlier transaction","A refund lowers the original transaction's amount","A compensating transaction is a new transaction"],"correct":2,"explanation":"A refund is a new linked transaction; the original stays as it was. No correction method edits the original record."},
    {"section":"Refunds, reversals and compensating transactions","question":"How can a refund be traced back to the purchase it relates to?","options":["It's a new transaction linked to the original","The purchase record is edited to mention it","The purchase is deleted when it's refunded","The refund replaces the purchase in the ledger"],"correct":0,"explanation":"The lesson describes a refund as a new transaction linked to the original, so both stay in the records and the link shows how they relate."},
    {"section":"Disputes and chargebacks","question":"What is the problem with this case?","options":["Nothing; evidence was due by 03-16","The customer should have raised it by 03-01","Delivery proof isn't accepted as evidence","The evidence came after the 03-12 deadline"],"correct":3,"explanation":"Evidence must arrive within the set time limit. Ten days from 03-02 is 03-12, so the 03-15 submission is late however strong the proof is.","code":"Case D-210   card charge C-44   89.00   \"item not received\"\n03-01  customer disputes C-44 with the issuer\n03-02  merchant notified; evidence due within 10 days\n03-15  merchant submits signed delivery proof\n03-16  case reviewed"},
    {"section":"Disputes and chargebacks","question":"Which file is NOT the kind of evidence the lesson describes?","options":["File 1","File 4","File 2","File 3"],"correct":1,"explanation":"The lesson's examples are receipts, delivery proof and communications. A marketing banner proves nothing about the transaction.","code":"Evidence pack for case D-215\n1  receipt.pdf        order receipt for 64.00\n2  delivery.pdf       courier proof of delivery, signed\n3  email-0305.txt     customer email confirming the parcel came\n4  advert.png         the product's marketing banner"},
    {"section":"Disputes and chargebacks","question":"Was this dispute raised in time?","options":["No, the window closed on 2026-03-11","Yes, the window closes on 2026-03-15","Yes, the window closes on 2026-03-20","No, the window closed on 2026-02-10"],"correct":0,"explanation":"60 days after 10 January is 11 March (21 days left in January + 28 in February + 11 in March). A dispute on 15 March is outside the time limit.","code":"Card scheme rule for this case type:\n  dispute within 60 days of the transaction date\nTransaction date:  2026-01-10\nDispute raised:    2026-03-15\n(2026 is not a leap year)"},
    {"section":"Disputes and chargebacks","question":"What follows this decision for a card payment?","options":["The issuer edits the second charge to zero","The customer is charged 49.99 again","A chargeback of 49.99 under network rules","Nothing, the merchant must agree first"],"correct":2,"explanation":"For cards, an upheld dispute leads to a chargeback under the card network's rules, returning the disputed 49.99.","code":"Case D-310   card   49.99\nCustomer: \"charged twice for one order\"\nIssuer review: both charges are for the same order\nMerchant evidence: none submitted\nDecision: dispute upheld"},
    {"section":"Disputes and chargebacks","question":"A merchant agrees with a complaint and returns the money itself, with no dispute raised. What is this?","options":["A chargeback under network rules","A refund, not a chargeback","A reversal by the card network","A dispute upheld by the issuer"],"correct":1,"explanation":"Returning funds as a new linked transaction is a refund. A chargeback only follows an upheld card dispute under network rules."},
    {"section":"Disputes and chargebacks","question":"Who provides evidence in a card dispute?","options":["Only the customer who raised it","Only the merchant being challenged","Only the card network","Both sides of the dispute"],"correct":3,"explanation":"The lesson says both sides provide evidence, such as receipts, delivery proof or communications, within set time limits."},
    {"section":"Disputes and chargebacks","question":"Both cases are decided on day 11. Which merchant has evidence on file?","options":["Cases A and B","Case B only","Case A only","None of them"],"correct":2,"explanation":"Evidence counts only within the set time limit. Only Case A's proof arrived by day 10; B's came on day 12 and C sent none.","code":"Evidence limit for both cases: day 10\nCase A  merchant uploads delivery proof on day 5\nCase B  merchant replies \"we'll send it next week\" on day 9,\n        uploads proof on day 12\nCase C  merchant uploads nothing"},
    {"section":"Exception queues and manual intervention","question":"What does this exception item lack?","options":["A clear owner","Context to investigate it","An amount to correct","A transaction reference"],"correct":0,"explanation":"Each item needs context, a clear owner and an audit trail. EXQ-118 has context but nobody owns it, which is why nothing has happened for two days.","code":"EXQ-118   partial failure   400.00\n  context: transfer T-5, debit OK, credit ERROR, logs attached\n  owner:   (none)\n  history: created 2 days ago; no actions recorded\n  customer: not yet contacted"},
    {"section":"Exception queues and manual intervention","question":"Which item meets all three of the lesson's needs?","options":["EXQ-1","EXQ-2","EXQ-4","EXQ-3"],"correct":3,"explanation":"Each queue item needs enough context to investigate, a clear owner and an audit trail. Only EXQ-3 has all three.","code":"item     context   owner   audit trail\nEXQ-1    yes       yes     no\nEXQ-2    no        yes     yes\nEXQ-3    yes       yes     yes\nEXQ-4    yes       no      yes"},
    {"section":"Exception queues and manual intervention","question":"What is wrong with this draft update?","options":["It should not be sent until the case is closed","It isn't accurate; the transfer is still stuck","It is fine, as it keeps the customer calm","It should come from the recipient's bank"],"correct":1,"explanation":"Customers should get accurate, honest status updates. The transfer is stuck and being traced, so promising completion today is not honest.","code":"Exception EXQ-140: transfer status STUCK, being traced\nDraft message to customer:\n  \"Good news! Your payment is complete and will\n   definitely reach the recipient today.\"\nSent by: ops-3"},
    {"section":"Exception queues and manual intervention","question":"What is missing from this record of a manual fix?","options":["Who made the change and why","The account's opening date","The customer's phone number","The interest rate on acct-55"],"correct":0,"explanation":"Manual interventions need an audit trail of what was done. This change has no user or reason, so it can't be reviewed or proven.","code":"Balance change on acct-55\n  before:  600.00\n  after: 1,000.00\n  user:    (blank)\n  time:    11:40"},
    {"section":"Exception queues and manual intervention","question":"Which transactions go into exception queues for operations staff?","options":["Every transaction above a fixed amount","Every declined card payment","Those the system can't resolve automatically","Only card disputes raised by customers"],"correct":2,"explanation":"Exception queues hold the transactions that the system can't resolve on its own, so operations staff can investigate them."},
    {"section":"Exception queues and manual intervention","question":"Which statement about exception queues is false?","options":["Each queue item should have a clear owner","Customers needn't hear anything until it's closed","Manual actions need an audit trail","Customers should get honest status updates"],"correct":1,"explanation":"The lesson says customers should be kept informed with accurate, honest status updates while their exception is being worked."},
    {"section":"Practical: the missing transfer","question":"The recipient says nothing arrived. What is the best decision?","options":["Refund the payer straight away","Reverse the debit on the payer's account","Wait another week before doing anything","Trace it with the receiving bank"],"correct":3,"explanation":"The money left the bank and settled with the receiving bank, so it needs tracing there. Reversing or refunding would pay the customer twice if the funds are found.","code":"Status:      SENT\nLedger:      debit 1,200.00 posted 03-02\nRail:        accepted 03-02, delivered to the receiving bank\nSettlement:  settled 03-02, run 4\nRecipient:   \"not received\" (03-04)"},
    {"section":"Practical: the missing transfer","question":"What is the best decision here?","options":["Trace it with the receiving bank","Wait for settlement to complete","Reverse the debit; the money never left","Debit the payer again to resend it"],"correct":2,"explanation":"The payment never reached the rail and nothing settled, so the money is still at the bank. The debit should be reversed with a new entry and the customer told.","code":"Status:      FAILED (internal error before submission)\nLedger:      debit 1,200.00 posted 03-02\nRail:        no record of the payment\nSettlement:  nothing settled\nRecipient:   \"not received\" (03-04)"},
    {"section":"Practical: the missing transfer","question":"The customer asks where this transfer is. What is the best decision?","options":["Wait, and tell the customer when to expect it","Trace it with the receiving bank now","Reverse the debit as it's still pending","Refund the customer and resend tomorrow"],"correct":0,"explanation":"The transfer is pending within its normal window, so it isn't stuck. The right call is to wait and give the customer an accurate expected time.","code":"Submitted:   03-04 15:10\nRail:        settles the next business day\nNow:         03-04 17:00\nStatus:      PENDING\nLedger:      debit posted 03-04 15:10"},
    {"section":"Practical: the missing transfer","question":"Which draft is the right customer update for a transfer being traced?","options":["Draft A","Draft C","Draft D","Draft B"],"correct":3,"explanation":"The update should be accurate and honest: what is known, what is being done and when the customer will hear next. Draft B does that.","code":"A  \"Your money is lost. There is nothing we can do.\"\nB  \"Your 1,200.00 left us on 2 March. We're tracing it with\n    the receiving bank and will update you by 6 March.\"\nC  \"Everything is fine, it will turn up soon.\"\nD  \"Please contact the recipient's bank yourself.\""},
    {"section":"Practical: the missing transfer","question":"Before choosing to refund, why check the rail and settlement records?","options":["Refunds are only allowed once settlement is final","If the money already left, a refund could pay twice","The settlement record sets the refund's fee","The rail must approve every refund in advance"],"correct":1,"explanation":"If the transfer already left the bank and settled, the funds may still be found by tracing. Refunding first could leave the customer paid twice; the checks decide between wait, trace, reverse or refund."},
  ] as SeedQuestion[]).map(retireAt([1,12,20,21,22,24,26,29,32,33,36,37,44,48,50])),
};
