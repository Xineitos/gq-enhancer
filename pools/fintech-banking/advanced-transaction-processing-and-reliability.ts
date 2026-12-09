import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "advanced-transaction-processing-and-reliability",
  "idPrefix": "fin.reliability",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why are reliability techniques critical in financial systems?",
      "options": [
        "A bug can move money twice or lose it",
        "Bugs don't affect money",
        "They only improve speed",
        "Regulators ignore bugs"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer double-taps 'pay' and is charged once. What made that possible?",
      "options": [
        "A faster server",
        "A larger balance",
        "An idempotency key",
        "A chargeback"
      ],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'atomic' mean?",
      "options": [
        "All of the transaction happens or none of it does",
        "It runs very fast",
        "It's encrypted",
        "It's logged"
      ],
      "correct": 0,
      "explanation": "Atomic."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'consistent' mean?",
      "options": [
        "It runs the same time daily",
        "It never changes",
        "It's backed up",
        "It moves the data from one valid state to another"
      ],
      "correct": 3,
      "explanation": "Consistent."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'isolated' mean?",
      "options": [
        "The server is offline",
        "Only one user exists",
        "It's encrypted",
        "Concurrent transactions don't see each other's partial work"
      ],
      "correct": 3,
      "explanation": "Isolated."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'durable' mean?",
      "options": [
        "It lasts one second",
        "It's very large",
        "Once committed, it survives crashes",
        "It's compressed"
      ],
      "correct": 2,
      "explanation": "Durable."
    },
    {
      "section": "ACID transactions",
      "question": "A transfer's debit commits but the credit doesn't. Which ACID property was violated?",
      "options": [
        "Durability",
        "Isolation",
        "Consistency only",
        "Atomicity"
      ],
      "correct": 3,
      "explanation": "All or nothing."
    },
    {
      "section": "ACID transactions",
      "question": "A committed payment disappears after a server crash. Which property failed?",
      "options": [
        "Atomicity",
        "Isolation",
        "Consistency",
        "Durability"
      ],
      "correct": 3,
      "explanation": "Durable."
    },
    {
      "section": "Concurrency and race conditions",
      "question": "What is a race condition?",
      "options": [
        "Two operations read and update the same data at once and the result depends on timing",
        "A fast payment",
        "A slow server",
        "A failed login"
      ],
      "correct": 0,
      "explanation": "Race."
    },
    {
      "section": "Concurrency and race conditions",
      "question": "Two $80 withdrawals both read a $100 balance and both succeed. What happened?",
      "options": [
        "Correct behaviour",
        "A chargeback",
        "A race condition",
        "Interest posting"
      ],
      "correct": 2,
      "explanation": "Lesson example."
    },
    {
      "section": "Concurrency and race conditions",
      "question": "Which techniques prevent race conditions?",
      "options": [
        "Isolation levels, row locks and optimistic concurrency checks",
        "Bigger servers",
        "More logging only",
        "Faster networks"
      ],
      "correct": 0,
      "explanation": "Prevention."
    },
    {
      "section": "Concurrency and race conditions",
      "question": "With correct locking, what happens to the second $80 withdrawal?",
      "options": [
        "It also succeeds",
        "It doubles",
        "It's ignored silently",
        "It sees the updated balance or is rejected"
      ],
      "correct": 3,
      "explanation": "Correct outcome."
    },
    {
      "section": "Double spending and idempotency",
      "question": "What is double spending?",
      "options": [
        "Spending in two currencies",
        "The same money being spent twice",
        "Paying a fee",
        "A refund"
      ],
      "correct": 1,
      "explanation": "Double spending."
    },
    {
      "section": "Double spending and idempotency",
      "question": "How does an idempotency key work?",
      "options": [
        "The client sends a unique key; the server remembers processed keys and returns the original result for repeats",
        "It encrypts the payment",
        "It speeds up the network",
        "It blocks all retries"
      ],
      "correct": 0,
      "explanation": "Idempotency."
    },
    {
      "section": "Double spending and idempotency",
      "question": "A retried request arrives with an idempotency key the server already processed. What should the server do?",
      "options": [
        "Debit again",
        "Reject the customer",
        "Return the original result without debiting again",
        "Delete the account"
      ],
      "correct": 2,
      "explanation": "Repeat handling."
    },
    {
      "section": "Double spending and idempotency",
      "question": "Who generates the idempotency key?",
      "options": [
        "The central bank",
        "The card network",
        "No one",
        "The client, per request"
      ],
      "correct": 3,
      "explanation": "Client."
    },
    {
      "section": "State machines",
      "question": "Why use a state machine for transactions?",
      "options": [
        "Only allowed transitions can happen, preventing impossible states",
        "To make payments slower",
        "For decoration",
        "To skip validation"
      ],
      "correct": 0,
      "explanation": "Allowed transitions."
    },
    {
      "section": "State machines",
      "question": "In the course's flow, what comes after 'initiated'?",
      "options": [
        "Posted",
        "Validating",
        "Completed",
        "Failed"
      ],
      "correct": 1,
      "explanation": "Flow."
    },
    {
      "section": "State machines",
      "question": "From 'validating', which states can a transaction move to?",
      "options": [
        "Rejected, authorized or declined",
        "Posted or completed",
        "Settled only",
        "Refunded only"
      ],
      "correct": 0,
      "explanation": "Flow."
    },
    {
      "section": "State machines",
      "question": "From 'processing', which states can it move to?",
      "options": [
        "Pending, failed or posted",
        "Initiated",
        "Validating",
        "Declined"
      ],
      "correct": 0,
      "explanation": "Flow."
    },
    {
      "section": "State machines",
      "question": "What follows 'posted' in the course's flow?",
      "options": [
        "Validating",
        "Completed",
        "Declined",
        "Initiated"
      ],
      "correct": 1,
      "explanation": "Flow."
    },
    {
      "section": "State machines",
      "question": "Which impossible transition does a state machine prevent?",
      "options": [
        "Validating to authorized",
        "Posted to completed",
        "Initiated to validating",
        "A declined payment being posted"
      ],
      "correct": 3,
      "explanation": "Prevention."
    },
    {
      "section": "State machines",
      "question": "Can a transaction move from pending back to processing in the course's flow?",
      "options": [
        "No",
        "Only on weekends",
        "Only for refunds",
        "Yes"
      ],
      "correct": 3,
      "explanation": "Pending loop."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means financial entries are recorded?",
      "options": [
        "Authorized",
        "Pending",
        "Posted",
        "Initiated"
      ],
      "correct": 2,
      "explanation": "Posted."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means obligations are discharged?",
      "options": [
        "Settled",
        "Posted",
        "Authorized",
        "Validating"
      ],
      "correct": 0,
      "explanation": "Settled."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means validation failed?",
      "options": [
        "Declined",
        "Rejected",
        "Failed",
        "Expired"
      ],
      "correct": 1,
      "explanation": "Rejected."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means authorization was denied?",
      "options": [
        "Declined",
        "Rejected",
        "Failed",
        "Refunded"
      ],
      "correct": 0,
      "explanation": "Declined."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means the validity period was exceeded?",
      "options": [
        "Failed",
        "Expired",
        "Disputed",
        "Pending"
      ],
      "correct": 1,
      "explanation": "Expired."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means the transaction is being challenged?",
      "options": [
        "Reversed",
        "Disputed",
        "Refunded",
        "Expired"
      ],
      "correct": 1,
      "explanation": "Disputed."
    },
    {
      "section": "Transaction statuses",
      "question": "Which status means the financial effect was offset?",
      "options": [
        "Reversed",
        "Refunded",
        "Settled",
        "Posted"
      ],
      "correct": 0,
      "explanation": "Reversed."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "Why can't one database transaction cover a payment across several services?",
      "options": [
        "Each service has its own data and the work spans the network",
        "Databases are too slow",
        "It's illegal",
        "Services share one table"
      ],
      "correct": 0,
      "explanation": "Distributed."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "What is a saga?",
      "options": [
        "A sequence of steps, each with a compensating step that undoes it if a later step fails",
        "A long log file",
        "A single SQL transaction",
        "A card network"
      ],
      "correct": 0,
      "explanation": "Saga."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "In a saga, the credit step fails after the debit step. What happens?",
      "options": [
        "Nothing",
        "The debit is deleted from history",
        "The debit's compensating step runs to undo it",
        "The customer is charged twice"
      ],
      "correct": 2,
      "explanation": "Compensation."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "What does the transactional outbox pattern do?",
      "options": [
        "Sends emails to customers",
        "Deletes old events",
        "Skips the database",
        "Writes a business change and its event in the same database transaction, then publishes the event"
      ],
      "correct": 3,
      "explanation": "Outbox."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "What problem does the outbox pattern prevent?",
      "options": [
        "Slow queries",
        "Card fraud",
        "Events being lost or sent for changes that didn't happen",
        "FX losses"
      ],
      "correct": 2,
      "explanation": "Consistency."
    },
    {
      "section": "Retries, timeouts and ordering",
      "question": "What must retries rely on to be safe?",
      "options": [
        "Faster servers",
        "Larger balances",
        "Idempotency",
        "Manual approval"
      ],
      "correct": 2,
      "explanation": "Safe retries."
    },
    {
      "section": "Retries, timeouts and ordering",
      "question": "What should follow a timeout before deciding what happened?",
      "options": [
        "An immediate retry",
        "An assumption of failure",
        "A status check",
        "Account closure"
      ],
      "correct": 2,
      "explanation": "Status check."
    },
    {
      "section": "Retries, timeouts and ordering",
      "question": "Which operations must be processed in order?",
      "options": [
        "Dependent ones, such as a debit before its reversal",
        "None ever",
        "Only balance inquiries",
        "Only fees"
      ],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "section": "Retries, timeouts and ordering",
      "question": "What is eventual consistency?",
      "options": [
        "Different services agree after a short delay rather than instantly",
        "Data is never consistent",
        "Data is always instantly consistent",
        "Data is deleted"
      ],
      "correct": 0,
      "explanation": "Eventual."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Why shouldn't money be stored in floating-point numbers?",
      "options": [
        "They can't represent many decimal values exactly",
        "They're too large",
        "They're encrypted",
        "Databases ban them"
      ],
      "correct": 0,
      "explanation": "Precision."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "What should you use instead of floats for money?",
      "options": [
        "Strings with commas",
        "Integer minor units or decimal types like Decimal or BigDecimal",
        "Doubles",
        "Random numbers"
      ],
      "correct": 1,
      "explanation": "Types."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Why store the currency with every amount?",
      "options": [
        "Different currencies have different decimal places",
        "For decoration",
        "To raise fees",
        "It's not needed"
      ],
      "correct": 0,
      "explanation": "Currency."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Should rounding rules be left to defaults?",
      "options": [
        "No, define them explicitly",
        "Yes, always",
        "Only for USD",
        "Only for loans"
      ],
      "correct": 0,
      "explanation": "Explicit rounding."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Storing $10.25 as 1025 cents is an example of what?",
      "options": [
        "Floating point",
        "Rounding error",
        "Integer minor units",
        "FX conversion"
      ],
      "correct": 2,
      "explanation": "Minor units."
    },
    {
      "section": "Practical: a safe transfer service",
      "question": "Which three things must the practical's transfer service handle?",
      "options": [
        "Marketing emails, logos and fonts",
        "Only fast responses",
        "Duplicate debits, concurrent transfers and recovery from partial failures",
        "Only logging"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a safe transfer service",
      "question": "How should the service recover from a failure between debit and credit?",
      "options": [
        "Complete or compensate the transfer",
        "Delete both records",
        "Ignore it",
        "Charge a fee"
      ],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "section": "Concurrency and race conditions",
      "question": "Which ACID property mainly protects against two transactions seeing each other's half-done work?",
      "options": [
        "Durability",
        "Atomicity",
        "Consistency",
        "Isolation"
      ],
      "correct": 3,
      "explanation": "Isolation."
    },
    {
      "section": "Double spending and idempotency",
      "question": "A webhook from a provider is delivered twice. Which technique stops a double credit?",
      "options": [
        "Idempotent handling keyed on the event or transaction ID",
        "Larger servers",
        "Ignoring all webhooks",
        "Faster retries"
      ],
      "correct": 0,
      "explanation": "Idempotency."
    },
    {
      "section": "Why should you know this?",
      "question": "A transfer fails halfway. What puts things right?",
      "options": [
        "Deleting the transfer",
        "A compensating transaction",
        "Restarting the server",
        "Charging a fee"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "0.1 + 0.2 in floating point doesn't exactly equal 0.3. What does that show?",
      "options": [
        "Floats are perfect",
        "Maths is broken",
        "Nothing",
        "Why floats are unsafe for money"
      ],
      "correct": 3,
      "explanation": "Float error."
    }
  ]
};
