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
      "options": [
        "They never happen",
        "Only regulators care",
        "Most customer complaints are about transactions that went wrong, and handling them protects customer and bank",
        "It only affects marketing"
      ],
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
      "options": [
        "Tell them to wait forever",
        "Debit them again",
        "Ignore it",
        "Investigate where the transaction stopped"
      ],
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
      "options": [
        "One that's complete",
        "One that was declined",
        "One waiting for processing or confirmation",
        "One that was deleted"
      ],
      "correct": 2,
      "explanation": "Pending."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "What does 'stuck' mean?",
      "options": [
        "Completed successfully",
        "Declined",
        "Refunded",
        "Pending far longer than expected, needing investigation"
      ],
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
      "options": [
        "It always means failure",
        "It always means success",
        "The caller doesn't know whether the other side processed the request",
        "It deletes data"
      ],
      "correct": 2,
      "explanation": "Unknown outcome."
    },
    {
      "section": "Technical failures",
      "question": "What is a duplicate transaction?",
      "options": [
        "The same instruction processed twice, often after a retry",
        "Two different customers paying",
        "A refund",
        "A reversal"
      ],
      "correct": 0,
      "explanation": "Duplicate."
    },
    {
      "section": "Technical failures",
      "question": "What is a partial failure?",
      "options": [
        "A small payment",
        "One step succeeded and another didn't, such as a debit without the matching credit",
        "A declined card",
        "A full success"
      ],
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
      "options": [
        "The card was cloned",
        "The original succeeded, and the retry wasn't checked or protected",
        "The bank went bust",
        "Interest was posted"
      ],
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
      "options": [
        "With new entries, so the audit trail stays complete",
        "By editing the original record",
        "By deleting records",
        "By ignoring them"
      ],
      "correct": 0,
      "explanation": "Never edit."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "What is a refund?",
      "options": [
        "Deleting the original payment",
        "Returning funds, fully or partially, as a new linked transaction",
        "A card decline",
        "A new loan"
      ],
      "correct": 1,
      "explanation": "Refund."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "What is a reversal?",
      "options": [
        "A new deposit",
        "Offsetting an earlier transaction",
        "A card issue",
        "A fee"
      ],
      "correct": 1,
      "explanation": "Reversal."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "What is a compensating transaction?",
      "options": [
        "A deleted transaction",
        "A duplicate",
        "A new transaction that undoes the effect of an earlier one",
        "A balance inquiry"
      ],
      "correct": 2,
      "explanation": "Compensating."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "When is a compensating transaction used?",
      "options": [
        "Never",
        "Only for cash",
        "Only on weekends",
        "When the original can't simply be deleted"
      ],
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
      "options": [
        "It's slower",
        "Databases can't delete",
        "It's fine to delete",
        "Deleting breaks the audit trail"
      ],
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
      "options": [
        "A new account",
        "A loan",
        "Nothing",
        "A chargeback under network rules"
      ],
      "correct": 3,
      "explanation": "Chargeback."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Which evidence might be used in a dispute?",
      "options": [
        "The customer's horoscope",
        "Branch photos",
        "Receipts, delivery proof and communications",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Evidence."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Do disputes have time limits?",
      "options": [
        "No",
        "Yes, evidence must be provided within set time limits",
        "Only for cash",
        "Only for wires"
      ],
      "correct": 1,
      "explanation": "Time limits."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Where do transactions the system can't resolve automatically go?",
      "options": [
        "The trash",
        "Exception queues for operations staff",
        "The customer's email",
        "Equity"
      ],
      "correct": 1,
      "explanation": "Queues."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "What does each exception queue item need?",
      "options": [
        "Only an amount",
        "A marketing tag",
        "Nothing",
        "Enough context to investigate, a clear owner and an audit trail"
      ],
      "correct": 3,
      "explanation": "Item needs."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "How should customers be kept informed during an exception?",
      "options": [
        "Not at all",
        "With guesses",
        "Only after a year",
        "With accurate, honest status updates"
      ],
      "correct": 3,
      "explanation": "Communication."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Why must manual interventions be audited?",
      "options": [
        "To slow staff down",
        "So every action on customer money can be reviewed",
        "It's optional",
        "For decoration"
      ],
      "correct": 1,
      "explanation": "Accountability."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "In the missing-transfer practical, which records do you check?",
      "options": [
        "Transaction status, ledger entries, payment rail records and settlement",
        "Only the app screen",
        "The customer's diary",
        "Only the amount"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "Which actions might you decide on in the practical?",
      "options": [
        "Debit again",
        "Wait, trace, reverse or refund",
        "Close the bank",
        "Ignore it"
      ],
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
      "options": [
        "Retrying faster",
        "Checking status first and using idempotency",
        "Disabling logs",
        "Raising limits"
      ],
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
      "options": [
        "They're always harmless",
        "Money can leave one account without arriving in another",
        "They increase interest",
        "They delete accounts"
      ],
      "correct": 1,
      "explanation": "Imbalance."
    },
    {
      "section": "Refunds, reversals and compensating transactions",
      "question": "A transfer failed after the debit posted. What corrects it?",
      "options": [
        "Deleting the debit row",
        "Charging a fee",
        "A compensating credit back to the payer (or completing the transfer)",
        "Ignoring it"
      ],
      "correct": 2,
      "explanation": "Compensate."
    },
    {
      "section": "Disputes and chargebacks",
      "question": "Who decides a card dispute's outcome?",
      "options": [
        "The customer alone",
        "The merchant alone",
        "It's decided under the card network's rules, with issuer and acquirer evidence",
        "SWIFT"
      ],
      "correct": 2,
      "explanation": "Rules."
    },
    {
      "section": "Practical: the missing transfer",
      "question": "The ledger shows the debit, and the rail shows the payment was rejected by the receiving bank. What's the likely action?",
      "options": [
        "Return the funds to the customer and tell them why",
        "Debit again",
        "Wait forever",
        "Close the account"
      ],
      "correct": 0,
      "explanation": "Rejected payment."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer disputes a card charge. What does your work involve?",
      "options": [
        "Deleting the charge",
        "Gathering the evidence for a chargeback",
        "Ignoring the customer",
        "Raising fees"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Exception queues and manual intervention",
      "question": "Why should status updates to customers be honest even when the news is bad?",
      "options": [
        "Accurate information builds trust and avoids false expectations",
        "Customers don't care",
        "Honesty is optional",
        "It slows processing"
      ],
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
      "options": [
        "Only deletion",
        "All of them: refunds, reversals and compensating transactions",
        "None",
        "Only editing"
      ],
      "correct": 1,
      "explanation": "Audit trail."
    },
    {
      "section": "Failed, declined, pending and stuck",
      "question": "Insufficient funds and invalid details: which leads to a decline and which to a rejection?",
      "options": [
        "Insufficient funds → declined; invalid details → rejected/failed",
        "Both declined",
        "Both rejected",
        "Neither"
      ],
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
      "options": [
        "Declines, refunds, fees",
        "Gross, net, final",
        "Network timeouts, duplicate transactions and partial failures",
        "KYC, AML, CTF"
      ],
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
