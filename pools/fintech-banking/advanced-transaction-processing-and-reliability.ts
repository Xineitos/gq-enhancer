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
      "options": ["A bug can move money twice or lose it", "Bugs don't affect money, only screens", "They only improve the system's speed", "Regulators ignore bugs in payment code"],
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
      "options": ["All of it happens, or none of it does", "It runs very fast, in a single step", "It's encrypted before it's stored", "It's logged before it's applied"],
      "correct": 0,
      "explanation": "Atomic."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'consistent' mean?",
      "options": ["It runs at the same time every day", "It never changes once it's written", "It's backed up to another region", "It moves data between valid states"],
      "correct": 3,
      "explanation": "Consistent."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'isolated' mean?",
      "options": ["The server is taken offline while it runs", "Only one user exists in the system", "The transaction is encrypted in memory", "Concurrent work can't see partial results"],
      "correct": 3,
      "explanation": "Isolated."
    },
    {
      "section": "ACID transactions",
      "question": "What does 'durable' mean?",
      "options": ["It lasts for about one second", "It's very large in size on disk", "Once committed, it survives crashes", "It's compressed before it's stored"],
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
      "options": ["Two updates to the same data race on timing", "A payment that's processed very quickly", "A server that responds slowly under load", "A login that fails after too many tries"],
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
      "options": ["Isolation levels, row locks, optimistic checks", "Bigger servers that process requests faster", "More logging, and nothing else", "Faster networks between the services"],
      "correct": 0,
      "explanation": "Prevention."
    },
    {
      "section": "Concurrency and race conditions",
      "question": "With correct locking, what happens to the second $80 withdrawal?",
      "options": ["It also succeeds, overdrawing the account", "It doubles the amount withdrawn", "It's ignored silently by the system", "It sees the updated balance or is rejected"],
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
      "options": ["The server stores each key and replays its result", "It encrypts the payment details in transit", "It speeds up the network between services", "It blocks every retry the client makes"],
      "correct": 0,
      "explanation": "Idempotency."
    },
    {
      "section": "Double spending and idempotency",
      "question": "A retried request arrives with an idempotency key the server already processed. What should the server do?",
      "options": ["Debit the customer again for the retry", "Reject the customer as a likely fraudster", "Return the original result without debiting again", "Delete the customer's account"],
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
      "options": ["Only allowed transitions can ever happen", "To make payments deliberately slower", "It's decoration for the architecture diagram", "To skip validation for trusted payments"],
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
      "options": ["Rejected, authorized or declined", "Posted or completed", "Settled, and nothing else", "Refunded, and nothing else"],
      "correct": 0,
      "explanation": "Flow."
    },
    {
      "section": "State machines",
      "question": "From 'processing', which states can it move to?",
      "options": ["Pending, failed or posted", "Initiated, starting again", "Validating, going back", "Declined, by the issuer"],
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
      "options": ["Each service owns its data, across a network", "Databases are too slow for payments", "It's illegal for payments to span services", "All services share one database table"],
      "correct": 0,
      "explanation": "Distributed."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "What is a saga?",
      "options": ["Steps, each with a compensating undo step", "A long log file of a payment's steps", "A single SQL transaction across services", "A card network used for transfers"],
      "correct": 0,
      "explanation": "Saga."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "In a saga, the credit step fails after the debit step. What happens?",
      "options": ["Nothing — the debit simply stays", "The debit is deleted from the history", "The debit's compensating step runs to undo it", "The customer is charged a second time"],
      "correct": 2,
      "explanation": "Compensation."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "What does the transactional outbox pattern do?",
      "options": ["Sends emails to customers about changes", "Deletes old events once they're published", "Skips the database to publish faster", "Saves a change and its event in one transaction"],
      "correct": 3,
      "explanation": "Outbox."
    },
    {
      "section": "Distributed transactions and sagas",
      "question": "What problem does the outbox pattern prevent?",
      "options": ["Slow queries against the outbox table", "Card fraud on the bank's online payments", "Lost events, or events for changes that failed", "FX losses on cross-border payments"],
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
      "options": ["Dependent ones, e.g. a debit before its reversal", "None — the order never matters for money", "Only balance inquiries from customers", "Only fee postings at the end of the day"],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "section": "Retries, timeouts and ordering",
      "question": "What is eventual consistency?",
      "options": ["Services agree after a short delay", "Data is never consistent anywhere", "Data is always instantly consistent", "Data is deleted after a delay"],
      "correct": 0,
      "explanation": "Eventual."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Why shouldn't money be stored in floating-point numbers?",
      "options": ["They can't represent many decimal values exactly", "They're too large to store efficiently", "They're encrypted by most databases", "Databases ban them for money columns"],
      "correct": 0,
      "explanation": "Precision."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "What should you use instead of floats for money?",
      "options": ["Strings with commas as separators", "Integer minor units or Decimal/BigDecimal", "Doubles, which have more precision", "Random numbers rounded at display"],
      "correct": 1,
      "explanation": "Types."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Why store the currency with every amount?",
      "options": ["Currencies have different decimal places", "It's decoration for statements", "To raise fees on foreign amounts", "It's not needed if amounts are decimal"],
      "correct": 0,
      "explanation": "Currency."
    },
    {
      "section": "Precision, rounding and currencies",
      "question": "Should rounding rules be left to defaults?",
      "options": ["No — define them explicitly", "Yes — defaults are always right", "Only for USD amounts", "Only for loan interest"],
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
      "options": ["Marketing emails, logos and fonts", "Only fast response times under load", "Duplicates, concurrency and partial failures", "Only logging of every request"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a safe transfer service",
      "question": "How should the service recover from a failure between debit and credit?",
      "options": ["Complete or compensate the transfer", "Delete both the debit and credit records", "Ignore it until the customer complains", "Charge a fee to cover the failure"],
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
      "options": ["Idempotent handling keyed on the event ID", "Larger servers to absorb duplicates", "Ignoring all webhooks from the provider", "Faster retries so the second is skipped"],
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
      "options": ["Floating point is perfect for currency", "Basic maths is broken in computers", "Nothing that matters for money", "Why floats are unsafe for money"],
      "correct": 3,
      "explanation": "Float error."
    }
  ]
};
