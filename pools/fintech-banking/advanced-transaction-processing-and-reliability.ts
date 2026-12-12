import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "advanced-transaction-processing-and-reliability",
  "idPrefix": "fin.reliability",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The lesson's three use cases are each solved by which techniques, in order?","options":["Idempotency keys, concurrency control, compensation","Encryption, multi-factor login, maker-checker","Batching, caching and sharding of the database","KYC checks, AML monitoring, sanctions screening"],"correct":0,"explanation":"Double-tap: idempotency key. Two simultaneous withdrawals: concurrency control. Failure halfway: a compensating transaction."},
    {"section":"Why should you know this?","question":"Which fix from the lesson stops this incident from happening again?","options":["Raise the app's request timeout to 60 seconds","Refund duplicate payments in a nightly job","Send a unique idempotency key with each payment","Let the ledger reject any second payment today"],"correct":2,"explanation":"With an idempotency key the retried request returns the original result instead of debiting again; a longer timeout only makes this less likely.","code":"INC-301: customer charged twice for one bill payment\n14:02:10  app sends POST /payments (no idempotency key)\n14:02:40  app times out waiting; the user taps \"Pay\" again\n14:02:41  second POST /payments accepted as another payment\n14:03:05  both payments posted to the customer's account"},
    {"section":"ACID transactions","question":"After the restart, what are the balances of A and B?","options":["A = 20, B = 80","A = 100, B = 0","A = 20, B = 0","A = 100, B = 80"],"correct":1,"explanation":"The transaction never committed, so atomicity means none of it happened: both updates are undone.","code":"-- before: A = 100, B = 0\nBEGIN;\nUPDATE accounts SET balance = balance - 80 WHERE id = 'A';\nUPDATE accounts SET balance = balance + 80 WHERE id = 'B';\n-- the database server crashes here, before COMMIT\n-- after restart:\nSELECT id, balance FROM accounts ORDER BY id;"},
    {"section":"ACID transactions","question":"What does the final SELECT return, and which ACID property does it show?","options":["50, showing atomicity","100, showing durability","50, showing isolation","100, showing atomicity"],"correct":3,"explanation":"The rollback undoes the debit as well as the failed insert: all of the transaction happens or none of it does.","code":"-- A's balance is 100; ledger row id 1 already exists\nBEGIN;\nUPDATE accounts SET balance = balance - 50 WHERE id = 'A';\nINSERT INTO ledger (id, account, amount) VALUES (1, 'A', -50);\n-- the INSERT fails (duplicate id); the app catches it and runs:\nROLLBACK;\nSELECT balance FROM accounts WHERE id = 'A';"},
    {"section":"ACID transactions","question":"Which ACID property does this rule help the database keep?","options":["Atomicity","Durability","Consistency","Isolation"],"correct":2,"explanation":"Consistency means a transaction moves data from one valid state to another; a negative balance is not a valid state here, so the change is refused.","code":"CREATE TABLE accounts (\n  id      TEXT PRIMARY KEY,\n  balance INTEGER NOT NULL CHECK (balance >= 0)\n);\nINSERT INTO accounts VALUES ('A', 100);\nUPDATE accounts SET balance = balance - 150 WHERE id = 'A';\n-- Error: CHECK constraint failed; balance stays 100"},
    {"section":"ACID transactions","question":"A report reads account A after a transfer's debit but before its credit, while the transfer is still uncommitted. Which property is too weak?","options":["Isolation","Durability","Atomicity","Consistency"],"correct":0,"explanation":"Isolation means concurrent transactions don't see each other's partial work; the report saw half a transfer."},
    {"section":"Concurrency and race conditions","question":"What does this program print?","options":["ok,rejected 20","ok,ok -60","rejected,rejected 100","ok,ok 20"],"correct":3,"explanation":"Both calls read 100 before either writes, so both succeed: a race condition. Each writes 100 - 80, so 160 leaves but the balance shows 20.","code":"let balance = 100;\nasync function withdraw(amount) {\n  const read = balance;                          // read the balance\n  await new Promise((r) => setTimeout(r, 10));   // other work\n  if (read >= amount) { balance = read - amount; return \"ok\"; }\n  return \"rejected\";\n}\nPromise.all([withdraw(80), withdraw(80)])\n  .then((r) => console.log(r.join(\",\"), balance));"},
    {"section":"Concurrency and race conditions","question":"Two requests run this UPDATE one after the other on account A (balance 100). What happens on request 2?","options":["1 row changed, final balance -60","0 rows changed, final balance 20","1 row changed, final balance 20","0 rows changed, final balance 100"],"correct":1,"explanation":"The check and the update happen in one statement, so the second withdrawal sees the updated balance of 20 and changes nothing; the app treats 0 rows as rejected.","code":"UPDATE accounts\nSET balance = balance - 80\nWHERE id = 'A' AND balance >= 80;\n-- request 1: rows changed = 1\n-- request 2: rows changed = ?\nSELECT balance FROM accounts WHERE id = 'A';"},
    {"section":"Concurrency and race conditions","question":"Both requests read balance 100 and version 7. What happens to request 2?","options":["It changes 0 rows, so it must re-read or be rejected","It changes 1 row, leaving the balance at 20 again","It changes 1 row, moving the version on to 9","It waits for request 1, then changes 1 row"],"correct":0,"explanation":"This is an optimistic concurrency check: the version is already 8, so request 2 matches no row and must re-read the new balance or be rejected.","code":"-- request 1 (withdraw 80):\nUPDATE accounts SET balance = 20, version = 8\nWHERE id = 'A' AND version = 7;          -- 1 row changed\n-- request 2 (withdraw 80), a moment later:\nUPDATE accounts SET balance = 20, version = 8\nWHERE id = 'A' AND version = 7;"},
    {"section":"Concurrency and race conditions","question":"Why is the outcome of a race condition hard to predict?","options":["It depends on the size of the amounts involved","It depends on which server handles the request","It depends on the timing of the two operations","It depends on the currency of the account"],"correct":2,"explanation":"A race condition is when two operations read and update the same data at once and the result depends on timing."},
    {"section":"Double spending and idempotency","question":"What does this program print?","options":["TX-2 10","TX-1 40","TX-1 10","TX-2 40"],"correct":1,"explanation":"The second k1 call replays the stored result without debiting, so only two debits happen: TX-0 then TX-1, leaving 40.","code":"const processed = new Map();\nlet balance = 100;\nfunction debit(key, amount) {\n  if (processed.has(key)) return processed.get(key);\n  balance -= amount;\n  const result = { id: \"TX-\" + processed.size, balance };\n  processed.set(key, result);\n  return result;\n}\ndebit(\"k1\", 30); debit(\"k1\", 30); console.log(debit(\"k2\", 30).id, balance);"},
    {"section":"Double spending and idempotency","question":"The first attempt debited the account but its response was lost. What is wrong with this retry code?","options":["Three attempts are too many for a payment","The key should be the amount, not a UUID","Payments should never be retried at all","Each retry gets a new key, so it looks new"],"correct":3,"explanation":"The server only recognises a retry if it carries the same key; a fresh key per attempt lets the retry debit again. Using the amount as the key would merge genuine separate payments.","code":"async function pay(amount) {\n  for (let attempt = 1; attempt <= 3; attempt++) {\n    const key = crypto.randomUUID();          // made inside the loop\n    const res = await post(\"/payments\", { amount }, { \"Idempotency-Key\": key });\n    if (res.ok) return res;\n  }\n  throw new Error(\"payment failed\");\n}"},
    {"section":"Double spending and idempotency","question":"The starting balance is 200.00. What is the balance after these three requests?","options":["120.00","-40.00","40.00","200.00"],"correct":2,"explanation":"The second request repeats key 7f3a and gets TX-1001 back without a new debit; 9c21 is a new key, so there are two debits of 80.00.","code":"10:00:01.120  POST /transfers  key=7f3a  amount=80.00  -> 201 TX-1001\n10:00:01.410  POST /transfers  key=7f3a  amount=80.00  -> 201 TX-1001\n10:00:05.900  POST /transfers  key=9c21  amount=80.00  -> 201 TX-1002\nserver: idempotency keys are remembered for 24 hours\nbalance at the end = ?"},
    {"section":"Double spending and idempotency","question":"A customer genuinely pays the same payee the same amount twice, a minute apart. How does idempotency treat this?","options":["Each has its own key, so both are processed","The second is refused as a double spend","The second returns the first result","Both are held until an operator reviews them"],"correct":0,"explanation":"Idempotency keys identify a request and its retries, not the amount; two separate requests carry two keys, so both debits happen."},
    {"section":"State machines","question":"What does this program print?","options":["false false false","true true false","false true true","false true false"],"correct":3,"explanation":"Declined has no outgoing transitions, pending can go back to processing, and authorized must go through processing before posted.","code":"const allowed = {\n  initiated: [\"validating\"],\n  validating: [\"rejected\", \"authorized\", \"declined\"],\n  authorized: [\"processing\"],\n  processing: [\"pending\", \"failed\", \"posted\"],\n  pending: [\"processing\"], posted: [\"completed\"],\n};\nconst can = (from, to) => (allowed[from] ?? []).includes(to);\nconsole.log(can(\"declined\", \"posted\"), can(\"pending\", \"processing\"), can(\"authorized\", \"posted\"));"},
    {"section":"State machines","question":"Which transition in this log breaks the course's flow?","options":["initiated -> validating","authorized -> posted","validating -> authorized","posted -> completed"],"correct":1,"explanation":"In the course's flow authorized leads to processing, and only processing can lead to posted.","code":"TX-88  initiated   -> validating\nTX-88  validating  -> authorized\nTX-88  authorized  -> posted\nTX-88  posted      -> completed\n(each line is one recorded state change)"},
    {"section":"State machines","question":"What should a state machine do with the last request?","options":["Refuse it; TX-90 stays declined","Allow it; the worker has newer data","Allow it, then mark TX-90 completed","Move TX-90 back to validating"],"correct":0,"explanation":"Enforcing allowed transitions prevents impossible states such as a declined payment being posted.","code":"TX-90  initiated   -> validating\nTX-90  validating  -> declined     (issuer said no)\n(2 minutes later a delayed worker asks:)\nTX-90  declined    -> posted ?\n(allowed transitions out of declined: none)"},
    {"section":"State machines","question":"How does the course say refunds and reversals may be handled in the state model?","options":["As extra states after completed","As edits to the original transaction","As separate linked transactions","As states that replace posted"],"correct":2,"explanation":"The lesson: settlement may be tracked separately, and refunds and reversals may be separate linked transactions."},
    {"section":"Transaction statuses","question":"What is TX-31's status after the last line?","options":["Authorized","Posted","Settled","Completed"],"correct":1,"explanation":"Posted means financial entries are recorded. Settled (obligations discharged) and completed come later.","code":"09:00:00  TX-31 request received\n09:00:01  TX-31 eligibility and details checked\n09:00:02  TX-31 issuer grants permission\n09:00:02  TX-31 execution under way\n09:00:03  TX-31 financial entries recorded in the ledger"},
    {"section":"Transaction statuses","question":"Which status should TX-120 get?","options":["Declined","Failed","Expired","Rejected"],"correct":3,"explanation":"Rejected means validation failed. Declined is for an authorization that was denied, and none was requested here.","code":"TX-120  initiated\nTX-120  validating\nTX-120  check: beneficiary account number fails the format check\nTX-120  no authorization was requested\nTX-120  -> ?"},
    {"section":"Transaction statuses","question":"Which status fits TX-205?","options":["Declined","Rejected","Failed","Reversed"],"correct":2,"explanation":"Failed means processing couldn't complete. It was authorized and validated, so declined and rejected don't apply, and nothing was posted to reverse.","code":"TX-205  authorized\nTX-205  processing: sending to the payment rail\nTX-205  error: rail unavailable after 3 attempts\nTX-205  processing stopped, no ledger entries recorded\nTX-205  -> ?"},
    {"section":"Transaction statuses","question":"Which status fits this authorization on day 8?","options":["Expired","Declined","Failed","Disputed"],"correct":0,"explanation":"Expired means the validity period was exceeded; the authorization was never declined or processed.","code":"AUTH-66  authorized on 1 March for 120.00\nAUTH-66  valid for 7 days\nAUTH-66  no capture or further processing received\nAUTH-66  today: 9 March\nAUTH-66  -> ?"},
    {"section":"Transaction statuses","question":"A payment is posted but not yet settled. What does that mean?","options":["Obligations are discharged; entries aren't yet recorded","Permission is granted; execution hasn't started yet","Funds were returned; the payment is being challenged","Entries are recorded; obligations aren't yet discharged"],"correct":3,"explanation":"Posted means financial entries are recorded; settled means obligations are discharged, which may be tracked separately."},
    {"section":"Distributed transactions and sagas","question":"What does this saga sketch print?","options":["debit A, refund A, reverse B","debit A, refund A","debit A, reverse B","debit A"],"correct":1,"explanation":"Only completed steps are compensated: the credit step failed and was never added to done, so only the debit's undo runs.","code":"const log = [];\nconst steps = [\n  { run: () => log.push(\"debit A\"), undo: () => log.push(\"refund A\") },\n  { run: () => { throw new Error(\"B closed\"); }, undo: () => log.push(\"reverse B\") },\n];\nconst done = [];\ntry { for (const s of steps) { s.run(); done.push(s); } }\ncatch { for (const s of done.reverse()) s.undo(); }\nconsole.log(log.join(\", \"));"},
    {"section":"Distributed transactions and sagas","question":"What can this code leave behind, and which pattern fixes it?","options":["A changed balance with no event; a transactional outbox","An event with no balance change; a transactional outbox","A changed balance with no event; a faster message broker","Nothing; the database rolls the update back on a crash"],"correct":0,"explanation":"The update committed but the event was never sent. The outbox writes the change and its event in one transaction and publishes from there.","code":"// transfer service\nawait db.run(\"UPDATE accounts SET balance = balance - 80 WHERE id = 'A'\");\n// the process crashes here\nawait broker.publish({ type: \"payment.posted\", account: \"A\", amount: -80 });\n// the database change and the publish are two separate actions"},
    {"section":"Distributed transactions and sagas","question":"The developer swapped the order to publish first. What can go wrong now?","options":["The event is lost while the balance changes","The balance is debited twice by the broker","An event is sent for a change that didn't happen","Nothing, because the event is sent first"],"correct":2,"explanation":"Other systems now react to a payment that was never posted. The outbox pattern stops events being sent for changes that didn't happen.","code":"// transfer service, version 2\nawait broker.publish({ type: \"payment.posted\", account: \"A\", amount: -80 });\nawait db.run(\"UPDATE accounts SET balance = balance - 80 WHERE id = 'A'\");\n// the UPDATE fails: account A is locked by an audit job\n// no retry is attempted"},
    {"section":"Distributed transactions and sagas","question":"Which steps need their compensating step to run?","options":["Steps 1, 2 and 3","Steps 1 and 2","Step 3 only","Step 1 only"],"correct":1,"explanation":"Compensating steps undo completed steps when a later step fails; step 3 had no effect and step 4 never ran.","code":"saga TR-55\nstep 1  debit account A 80.00        ok\nstep 2  convert 80.00 USD to JMD     ok\nstep 3  credit account B             FAILED (account closed)\nstep 4  send confirmation            not started"},
    {"section":"Distributed transactions and sagas","question":"When does a saga run its compensating steps?","options":["After every step, to check it worked","Only when the whole saga succeeds","Before the first step is attempted","When a later step in the saga fails"],"correct":3,"explanation":"Each saga step has a compensating step that undoes it if a later step fails."},
    {"section":"Retries, timeouts and ordering","question":"What should the client do next, according to the lesson?","options":["Assume it failed and resend under a new key","Mark it failed and ask the customer to retry","Check TX-77's status before deciding","Assume it succeeded and mark it completed"],"correct":2,"explanation":"Timeouts must be followed by a status check before deciding what happened; a new key would risk a second debit.","code":"10:00:00  POST /transfers TX-77 key=ab12 sent to the bank\n10:00:30  no response: client timeout\n10:00:30  the bank may or may not have processed TX-77\n10:00:31  next action = ?\n(the bank offers GET /transfers/TX-77)"},
    {"section":"Retries, timeouts and ordering","question":"What is wrong in this consumer's log?","options":["A reversal is processed before its debit","A race condition between two withdrawals","The reversal and debit amounts don't match","The same debit was processed twice"],"correct":0,"explanation":"Some operations must be processed in order, such as a debit before its reversal; this consumer applied them in arrival order.","code":"received 10:00:02  REVERSAL of TX-500   (+80.00)\nreceived 10:00:03  DEBIT TX-500         (-80.00)\nconsumer: applies messages in the order they arrive\n10:00:02  applied reversal of TX-500\n10:00:03  applied debit TX-500"},
    {"section":"Retries, timeouts and ordering","question":"What does this timeline show?","options":["A lost event that the outbox missed","A race condition on the balance","A double spend of 80.00","Eventual consistency between services"],"correct":3,"explanation":"Services agree after a short delay rather than instantly; the balance service caught up about a second later.","code":"10:00:00.000  ledger posts TX-9, balance 420.00 -> 340.00\n10:00:00.050  ledger publishes 'payment posted'\n10:00:00.400  app balance service still shows 420.00\n10:00:01.200  app balance service shows 340.00\n(no errors were logged)"},
    {"section":"Retries, timeouts and ordering","question":"What does this program print?","options":["3 3","3 1","5 1","1 1"],"correct":1,"explanation":"The third call succeeds and the loop stops, so there are 3 calls; every retry reuses k-42, so the server charges only once.","code":"let charges = 0, calls = 0;\nconst seen = new Set();\nfunction server(key) { if (!seen.has(key)) { seen.add(key); charges++; } }\nfunction send(key) { calls++; server(key); if (calls < 3) throw new Error(\"timeout\"); }\nfor (let i = 0; i < 5; i++) {\n  try { send(\"k-42\"); break; } catch {}\n}\nconsole.log(calls, charges);"},
    {"section":"Precision, rounding and currencies","question":"What does this program print?","options":["false 1.00","true 1.00","false 0.99","true 0.99"],"correct":0,"explanation":"Floats can't represent 0.10 exactly, so the sum is 0.9999999999999999: not equal to 1, though it rounds to 1.00 for display.","code":"let total = 0;\nfor (let i = 0; i < 10; i++) {\n  total += 0.10;   // ten 10-cent fees\n}\nconsole.log(total === 1.00, total.toFixed(2));"},
    {"section":"Precision, rounding and currencies","question":"What does this program print?","options":["22.54 2254.00","2254 2254.00","2254 22.54","2254 22.55"],"correct":2,"explanation":"Integer cents add exactly: 1999 + 250 + 5 = 2254, shown as 22.54 by dividing by 100 at display time.","code":"// amounts stored as integer minor units (cents)\nconst prices = [1999, 250, 5];\nconst totalCents = prices.reduce((a, b) => a + b, 0);\nconsole.log(totalCents, (totalCents / 100).toFixed(2));\n// the division happens only for display"},
    {"section":"Precision, rounding and currencies","question":"This prints \"2.68 2.67\". Why do the two results differ?","options":["Decimal always rounds up, whatever the rule","The float 2.675 isn't stored exactly","round() drops the third decimal place","Decimal stores 2.675 as a float inside"],"correct":1,"explanation":"Floats can't represent many decimal values exactly; the float is slightly below 2.675, so it rounds down, while Decimal holds 2.675 exactly and applies the stated rule.","code":"from decimal import Decimal, ROUND_HALF_UP\nfee = Decimal(\"2.675\")\na = fee.quantize(Decimal(\"0.01\"), rounding=ROUND_HALF_UP)\nb = round(2.675, 2)    # the same fee as a float\nprint(a, b)"},
    {"section":"Precision, rounding and currencies","question":"What is the problem with the third record?","options":["1500 should be stored as a float","Its amount is not in minor units","It needs a rounding rule, not a currency","Without a currency, 1500 can't be read"],"correct":3,"explanation":"Currencies have different decimal places, so the currency must always be stored with the amount; 1500 could mean 1,500 yen or 15.00 dollars.","code":"[\n  { \"amount\": 1500, \"currency\": \"JPY\" },\n  { \"amount\": 1500, \"currency\": \"USD\" },\n  { \"amount\": 1500 }\n]\n// JPY has no minor unit (1500 = 1,500 yen); USD has cents (1500 = 15.00)"},
    {"section":"Precision, rounding and currencies","question":"Which decimal types does the lesson name for storing money?","options":["Python's float and Java's double","JavaScript's Number and Java's Float","Python's Decimal and Java's BigDecimal","SQL's REAL and Python's float"],"correct":2,"explanation":"The lesson: use integer minor units or decimal types such as Python's Decimal or Java's BigDecimal."},
    {"section":"Practical: a safe transfer service","question":"What does this transfer service sketch print?","options":["ok,ok,rejected 40 60","ok,rejected,rejected 40 60","ok,ok,ok -80 180","ok,ok,rejected -20 120"],"correct":0,"explanation":"The repeated t1 replays \"ok\" without moving money; t2 needs 60 but A only has 40, so it is rejected.","code":"const accounts = { A: 100, B: 0 }; const seen = new Map();\nfunction transfer(key, from, to, amt) {\n  if (seen.has(key)) return seen.get(key);\n  if (accounts[from] < amt) return seen.set(key, \"rejected\").get(key);\n  accounts[from] -= amt; accounts[to] += amt;\n  return seen.set(key, \"ok\").get(key);\n}\nconst r = [transfer(\"t1\", \"A\", \"B\", 60), transfer(\"t1\", \"A\", \"B\", 60), transfer(\"t2\", \"A\", \"B\", 60)];\nconsole.log(r.join(\",\"), accounts.A, accounts.B);"},
    {"section":"Practical: a safe transfer service","question":"Which recovery action fits the practical?","options":["Delete TR-71's debit row from the ledger","Leave TR-71 until the customer complains","Debit A again so the transfer can restart","Credit B, or refund A if B can't be credited"],"correct":3,"explanation":"The practical's service recovers from a failure between debit and credit by completing the transfer or compensating it.","code":"transfer TR-71\n10:00:01  debit A 50.00 posted\n10:00:02  transfer service crashes before crediting B\n10:05:00  recovery job finds TR-71 in state DEBITED\n10:05:00  credit B = ?"},
    {"section":"Practical: a safe transfer service","question":"Which test best checks the practical's concurrency requirement?","options":["One transfer sent twice with the same idempotency key","Two transfers at once that together exceed A's balance","One transfer that fails between its debit and credit","One transfer with an amount given in floating point"],"correct":1,"explanation":"The concurrency requirement is that concurrent transfers never let a balance go negative, so one of the two must be rejected."},
  ] as SeedQuestion[]).map(retireAt([1,2,6,9,13,23,31,36,39,42,43,44,48,49,50])),
};
