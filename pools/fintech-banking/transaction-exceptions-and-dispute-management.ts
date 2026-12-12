import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "transaction-exceptions-and-dispute-management",
  "idPrefix": "fin.exceptions",
  "questions": [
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
    }
  ]
};
