import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "banking-accounting-and-ledgers",
  "idPrefix": "fin.ledger",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why is the ledger called the source of truth for money?",
      "options": ["It records every entry and must always balance", "It holds the bank's marketing data", "It's only kept for the auditors", "It stores customer passwords securely"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A reconciliation fails because a reversal was posted on one side only. What principle was broken?",
      "options": ["Interest calculation for the accounts", "Customer onboarding checks", "Card security for payments", "Double-entry: every posting must balance"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "In double-entry bookkeeping, what must always be true?",
      "options": [
        "Debits exceed credits",
        "Total debits equal total credits",
        "Credits exceed debits",
        "Only one side is recorded"
      ],
      "correct": 1,
      "explanation": "Balance."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "In how many accounts is each transaction recorded at minimum?",
      "options": [
        "Two",
        "One",
        "Zero",
        "Ten"
      ],
      "correct": 0,
      "explanation": "Double entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "For the bank, how does a liability account increase?",
      "options": [
        "With a debit",
        "With a credit",
        "With a hold",
        "With a refund only"
      ],
      "correct": 1,
      "explanation": "Liabilities."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "For the bank, how does an asset account increase?",
      "options": [
        "With a credit",
        "With a freeze",
        "It can't increase",
        "With a debit"
      ],
      "correct": 3,
      "explanation": "Assets."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "A customer deposits $500 cash. What does the bank record?",
      "options": [
        "Credit cash $500, debit deposits $500",
        "Debit cash $500, credit customer deposits $500",
        "Debit equity $500",
        "Credit income $500"
      ],
      "correct": 1,
      "explanation": "Deposit entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "A customer withdraws $100 cash. What does the bank record?",
      "options": [
        "Debit cash $100, credit deposits $100",
        "Debit customer deposits $100, credit cash $100",
        "Credit equity $100",
        "Debit income $100"
      ],
      "correct": 1,
      "explanation": "Withdrawal entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "The bank charges a $5 fee. Which accounts change?",
      "options": ["Debit cash $5, credit equity $5", "Debit cash $5, credit customer deposits $5", "Debit customer deposits $5, credit fee income $5", "Debit fee income $5, credit customer deposits $5"],
      "correct": 2,
      "explanation": "Fee entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Why is a customer deposit credited (not debited) in the bank's books?",
      "options": ["Deposits are assets, which grow with credits", "Credits always mean income for the bank", "It's a liability, and liabilities grow with credits", "It's random, depending on the core system"],
      "correct": 2,
      "explanation": "Liability."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is the chart of accounts?",
      "options": ["The list of all accounts the bank uses", "A graph of the bank's share price", "A list of every customer's name", "A map of the bank's branches"],
      "correct": 0,
      "explanation": "Chart of accounts."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is the general ledger?",
      "options": [
        "A single customer's statement",
        "The bank-wide record of all accounts",
        "A list of staff",
        "A card network report"
      ],
      "correct": 1,
      "explanation": "General ledger."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What are subledgers?",
      "options": ["Ledgers that have been deleted after audit", "Detailed ledgers that roll up into the general ledger", "Marketing lists split by customer segment", "Backup tapes kept for each branch"],
      "correct": 1,
      "explanation": "Subledgers."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What are journal entries?",
      "options": ["Customer complaints about transactions", "The debit and credit lines for each transaction", "Diary notes made by bank staff", "Email logs about each transaction"],
      "correct": 1,
      "explanation": "Journal entries."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "Which is an example of an account on a bank's chart of accounts?",
      "options": [
        "Customer deposits",
        "Customer birthdays",
        "Branch colours",
        "Staff names"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is a suspense account used for in the chart of accounts?",
      "options": ["Holding amounts that can't be matched yet", "Holding permanent profit for the year", "Paying staff salaries, and nothing else", "Recording card design costs"],
      "correct": 0,
      "explanation": "Suspense."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is a pending transaction?",
      "options": ["Recorded and already settled", "Deleted from the core system", "Known, but not yet in the ledger", "Reversed by the bank"],
      "correct": 2,
      "explanation": "Pending."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is a posted transaction?",
      "options": ["One the bank doesn't know about yet", "One that's still being typed in", "One recorded in the ledger", "One that was declined"],
      "correct": 2,
      "explanation": "Posted."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is the posting date?",
      "options": [
        "When the customer was born",
        "When the account will close",
        "When interest is reviewed",
        "When the entry is recorded"
      ],
      "correct": 3,
      "explanation": "Posting date."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is the value date?",
      "options": ["When the entry was typed into the system", "When the customer's card expires", "When money counts as moved for interest", "When the bank first opened for business"],
      "correct": 2,
      "explanation": "Value date."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "Can the value date differ from the posting date?",
      "options": [
        "No, never",
        "Yes",
        "Only for loans",
        "Only for ATMs"
      ],
      "correct": 1,
      "explanation": "Can differ."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "Do holds change the ledger balance?",
      "options": ["Yes, always, as soon as they're placed", "Only on weekends, when posting stops", "No — only the available balance", "Only for credit card accounts"],
      "correct": 2,
      "explanation": "Holds."
    },
    {
      "section": "Example: an internal transfer",
      "question": "A has $1,000, B has $500. A transfers $200. What are the balances after posting?",
      "options": [
        "A $800, B $700",
        "A $1,000, B $500",
        "A $800, B $500",
        "A $1,200, B $300"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Example: an internal transfer",
      "question": "In the example, what are the balances while the transfer is only initiated and validated?",
      "options": [
        "A $800, B $700",
        "A $1,000, B $500",
        "A $800, B $500",
        "A $0, B $1,500"
      ],
      "correct": 1,
      "explanation": "Before posting."
    },
    {
      "section": "Example: an internal transfer",
      "question": "What ledger entries does the bank record for the $200 transfer?",
      "options": ["Debit cash $200, credit equity $200", "Debit cash $200, credit B's deposits $200", "Debit B's deposits $200, credit A's deposits $200", "Debit A's deposit liability $200, credit B's $200"],
      "correct": 3,
      "explanation": "Entries."
    },
    {
      "section": "Example: an internal transfer",
      "question": "What is the total of A and B's balances after the transfer?",
      "options": [
        "$1,700",
        "$1,300",
        "$1,500",
        "$1,000"
      ],
      "correct": 2,
      "explanation": "Unchanged total."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Why must the debit and credit commit atomically?",
      "options": ["To make the transfer run noticeably faster", "So money never leaves A without reaching B", "To add fees to the transfer automatically", "It doesn't matter for internal transfers"],
      "correct": 1,
      "explanation": "Atomic."
    },
    {
      "section": "Example: an internal transfer",
      "question": "What does the internal transfer example exclude?",
      "options": [
        "Fees and holds",
        "The debit",
        "The credit",
        "Customer B"
      ],
      "correct": 0,
      "explanation": "Simplification."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Between which states do the balances in the example change?",
      "options": [
        "Validated to posted",
        "Initiated to validated",
        "Posted to completed",
        "They never change"
      ],
      "correct": 0,
      "explanation": "Posting."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "What does a trial balance check?",
      "options": ["That customers are happy with service", "That ATMs have enough cash loaded", "That total debits equal total credits", "That every card is still valid"],
      "correct": 2,
      "explanation": "Trial balance."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "The trial balance doesn't balance. What does that suggest?",
      "options": [
        "An entry is missing or wrong",
        "Everything is fine",
        "A customer closed their account",
        "Interest rates changed"
      ],
      "correct": 0,
      "explanation": "Imbalance."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "What does reconciliation compare?",
      "options": ["Two customers' birthday records", "Staff schedules across all branches", "The ledger with processor reports and statements", "Marketing budgets against actual spend"],
      "correct": 2,
      "explanation": "Reconciliation."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "Record a $500 cash deposit. Which account is debited?",
      "options": [
        "Customer deposits",
        "Fee income",
        "Cash",
        "Equity"
      ],
      "correct": 2,
      "explanation": "Asset up."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "Record a $100 ATM withdrawal. Which account is credited?",
      "options": [
        "Customer deposits",
        "Fee income",
        "Cash",
        "Loans"
      ],
      "correct": 2,
      "explanation": "Asset down."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "How do you reverse a $5 fee correctly?",
      "options": ["Delete the original fee entry from the ledger", "Edit the fee amount to zero in place", "Ignore it until month-end close", "Post opposites: debit fee income, credit deposits"],
      "correct": 3,
      "explanation": "Reversal entry."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "After recording all the practical's transactions, what do you produce?",
      "options": ["A marketing plan for the new products", "A design brief for the new cards", "A new account for the practical's customer", "A trial balance showing debits equal credits"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is a Level 1 exit criterion?",
      "options": ["Design a machine-learning fraud model", "Implement sagas across microservices", "Record financial impacts with double entry", "Write ISO 8583 parsers from scratch"],
      "correct": 2,
      "explanation": "Level 1."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is NOT a Level 1 exit criterion?",
      "options": ["Explain how banks operate", "Classify transactions by type", "Describe transaction lifecycles", "Design a full digital bank architecture"],
      "correct": 3,
      "explanation": "That's Level 3."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "A $200 internal transfer posts only the debit to A. What will the trial balance show?",
      "options": [
        "It balances perfectly",
        "It won't balance",
        "Equity increases",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Missing credit."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "A card purchase is authorized today but posts in two days. On which day does it reach the ledger?",
      "options": ["When it posts, in two days", "Today, when it's authorized", "Never — card purchases skip it", "At year end, in one batch"],
      "correct": 0,
      "explanation": "Posting."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "Customer subledger totals should match what in the general ledger?",
      "options": [
        "The fee income account",
        "The customer deposits account",
        "The equity account",
        "The cash account"
      ],
      "correct": 1,
      "explanation": "Roll-up."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Which account type increases with a debit for the bank?",
      "options": ["Assets such as cash and loans", "Customer deposit liabilities", "Shareholders' equity", "Fee income accounts"],
      "correct": 0,
      "explanation": "Debits."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Which account type increases with a credit for the bank?",
      "options": ["Cash held in the bank's own vaults", "Liabilities and income, e.g. deposits", "Loans the bank has made to customers", "Reserves held at the central bank"],
      "correct": 1,
      "explanation": "Credits."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "The trial balance balances, but a customer's balance is still wrong. Is that possible?",
      "options": ["No — a balanced trial balance proves it", "Yes — a wrong-account entry can still balance", "Only for loan accounts", "Only on weekends"],
      "correct": 1,
      "explanation": "Limits of trial balance."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Does an internal transfer between two customers change the bank's cash?",
      "options": ["Yes — the bank's cash rises by the amount", "No — it only moves liabilities around", "Yes — the bank's cash falls by the amount", "It doubles the bank's cash for the day"],
      "correct": 1,
      "explanation": "Internal transfer."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer's available balance is lower than their ledger balance. What's the likely reason?",
      "options": [
        "A deposit",
        "Interest earned",
        "A trial balance",
        "A hold or pending debit"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "A deposit is posted on Monday with a value date of Friday. When does it start earning interest?",
      "options": [
        "From the value date, Friday",
        "From Monday",
        "Never",
        "From the account opening date"
      ],
      "correct": 0,
      "explanation": "Value date."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "Which ledger gives the detail for a single customer account?",
      "options": [
        "A subledger",
        "The general ledger only",
        "The chart of accounts",
        "The trial balance"
      ],
      "correct": 0,
      "explanation": "Subledger."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "Record a $200 internal transfer from A to B. Which account is credited?",
      "options": [
        "A's deposit account",
        "B's deposit account",
        "Cash",
        "Fee income"
      ],
      "correct": 1,
      "explanation": "Credit B."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "What does double-entry make it easier to detect?",
      "options": [
        "Customer preferences",
        "Marketing trends",
        "Branch footfall",
        "Missing or one-sided entries"
      ],
      "correct": 3,
      "explanation": "Detection."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Reconciliation fails on this fee reversal. What is wrong?","options":["JE-501 should have been deleted instead","Nothing; a reversal needs only one line","JE-502 should debit customer deposits again","JE-502 lacks its credit to customer deposits"],"correct":3,"explanation":"Every transaction is recorded in at least two accounts with debits equal to credits. The reversal was posted on one side only; it also needs Cr customer deposits $5.00.","code":"Journal  JE-501  fee assessment\n  Dr  Customer deposits (C-77)   $5.00\n  Cr  Fee income                 $5.00\nJournal  JE-502  reversal of JE-501\n  Dr  Fee income                 $5.00\n  (no further lines)"},
    {"section":"Why should you know this?","question":"A customer asks why the two balances differ. What explains it?","options":["A deposit of $150.00 has not posted yet","A fee of $150.00 was posted to the ledger","The ledger is wrong and must be corrected","A $150.00 hold reduces available, not ledger"],"correct":3,"explanation":"Holds reduce the available balance without changing the ledger balance: 2,400 - 150 = 2,250.","code":"Account 55-203\n  Ledger balance       $2,400.00\n  Available balance    $2,250.00\n  Pending items:\n    card auth  $150.00  hold placed 13:02  (not posted)"},
    {"section":"Why should you know this?","question":"You implement a $200 transfer. Which posting plan keeps the ledger correct?","options":["Plan A","Plan B","Plan C","Plan D"],"correct":1,"explanation":"The two entries must always balance and commit atomically. Plan A can leave one side posted alone, C is one-sided, and D has two debits.","code":"Plan A: Dr A's deposits 200; commit. Then Cr B's deposits 200; commit.\nPlan B: Dr A's deposits 200 and Cr B's deposits 200;\n        commit both together, or neither.\nPlan C: Cr B's deposits 200 only; A is updated at month end.\nPlan D: Dr A's deposits 200 and Dr B's deposits 200;\n        commit both together."},
    {"section":"Double-entry bookkeeping","question":"A customer deposits $500 in cash at a branch. Which line completes the journal entry?","options":["Dr Customer deposits $500.00","Cr Fee income $500.00","Cr Cash $500.00","Cr Customer deposits $500.00"],"correct":3,"explanation":"The bank debits cash (an asset increases) and credits the customer's deposit account (a liability increases).","code":"JE-1101  cash deposit, customer C-12\n  Branch 004, teller T-17\n  Dr  Cash                     $500.00\n  ??  ????????????             $500.00\nTotal debits = total credits"},
    {"section":"Double-entry bookkeeping","question":"What is wrong with this journal entry?","options":["Cash should be credited, not debited","Customer deposits should be debited","Total debits do not equal total credits","A deposit needs only the cash line"],"correct":2,"explanation":"In double-entry bookkeeping total debits always equal total credits. Here $500 is debited but only $50 credited.","code":"JE-1102  cash deposit, customer C-19\n  Branch 004, teller T-17\n  Dr  Cash                     $500.00\n  Cr  Customer deposits         $50.00\nPosted 09:14"},
    {"section":"Double-entry bookkeeping","question":"The customer deposits account starts with a $10,000 credit balance. What is its balance after these entries?","options":["$10,605 credit","$9,395 credit","$10,395 credit","$10,405 credit"],"correct":2,"explanation":"A liability increases with a credit and decreases with a debit: 10,000 + 500 - 100 - 5 = 10,395.","code":"JE-1  Cr Customer deposits   $500   (cash deposit)\nJE-2  Dr Customer deposits   $100   (ATM withdrawal)\nJE-3  Dr Customer deposits     $5   (monthly fee)\nOpening: $10,000 credit\nClosing: ?"},
    {"section":"Double-entry bookkeeping","question":"What is the bank's cash account balance after these entries?","options":["$20,600 debit","$20,400 debit","$20,395 debit","$19,600 debit"],"correct":1,"explanation":"Cash is an asset: the deposit debit adds 500 and the withdrawal credit removes 100, so 20,000 + 500 - 100 = 20,400. The fee doesn't touch cash.","code":"Opening: Cash $20,000 debit\nJE-1  Dr Cash               $500   Cr Customer deposits  $500\nJE-2  Dr Customer deposits  $100   Cr Cash               $100\nJE-3  Dr Customer deposits    $5   Cr Fee income           $5\nClosing: Cash ?"},
    {"section":"Double-entry bookkeeping","question":"A customer withdraws $100 cash. Which line in this entry has the wrong direction?","options":["Line 1, which should be a debit","Line 2, which should be a debit","Both lines, which should be debits","Neither; both lines are correct"],"correct":0,"explanation":"The liability (customer deposits) decreases with a debit, and cash (an asset) decreases with a credit. Line 1 should be Dr customer deposits.","code":"JE-1203  cash withdrawal, customer C-40\n  ATM-22, posted 16:40\n  Line 1  Cr  Customer deposits   $100.00\n  Line 2  Cr  Cash                $100.00\nNarrative: liability falls, asset falls"},
    {"section":"Double-entry bookkeeping","question":"Which statement about the bank's books is false?","options":["A deposit liability decreases with a debit","Each transaction touches at least two accounts","Total debits always equal total credits","A customer deposit is an asset of the bank"],"correct":3,"explanation":"For a bank, customer deposits are liabilities, which is why a deposit is credited to the customer's deposit account."},
    {"section":"Double-entry bookkeeping","question":"When the bank posts a $500 cash deposit, what happens to its assets and liabilities?","options":["Assets rise $500; liabilities fall $500","Both fall by $500","Assets rise $500; liabilities are unchanged","Both rise by $500"],"correct":3,"explanation":"Debiting cash increases an asset and crediting customer deposits increases a liability, both by $500."},
    {"section":"Chart of accounts and ledgers","question":"The customer subledgers should roll up into the general ledger. What is the difference?","options":["None; the two agree","The subledgers are $50.00 higher","The general ledger is $50.00 higher","The subledgers are $550.00 higher"],"correct":1,"explanation":"800 + 700 + 1,250 = 2,750, which is $50 more than the general ledger's $2,700, so something has not rolled up correctly.","code":"Customer deposit subledgers\n  C-01  A. Cole      $800.00\n  C-02  B. Diaz      $700.00\n  C-03  E. Fox     $1,250.00\nGeneral ledger: Customer deposits   $2,700.00"},
    {"section":"Chart of accounts and ledgers","question":"Which excerpt is a journal entry?","options":["1","2","3","4"],"correct":3,"explanation":"Journal entries are the individual debit and credit lines recorded for a transaction. 1 is the chart of accounts, 2 a general ledger account and 3 a customer subledger.","code":"Four excerpts from the core banking system\n1  Cash | Loans | Customer deposits | Fee income | Suspense\n2  Customer deposits (all customers)   $2,750.00 credit\n3  C-02 B. Diaz: 01 Jun +$500, 04 Jun -$100, balance $700\n4  JE-88  Dr Customer deposits $5  /  Cr Fee income $5"},
    {"section":"Chart of accounts and ledgers","question":"Match the excerpts to the ledger terms.","options":["X subledger, Y general ledger, Z journal, W chart","X general ledger, Y journal, Z chart, W subledger","X chart, Y subledger, Z general ledger, W journal","X general ledger, Y subledger, Z chart, W journal"],"correct":3,"explanation":"The general ledger is the bank-wide record, subledgers are detailed ledgers that roll up into it, the chart of accounts lists all accounts, and journal entries are the debit and credit lines.","code":"X  the bank-wide record of every account it uses\nY  B. Diaz's account history, which rolls up into X\nZ  the list of all accounts the bank uses:\n   cash, loans, customer deposits, fee income, suspense\nW  Dr Cash $500 / Cr Customer deposits $500"},
    {"section":"Chart of accounts and ledgers","question":"Which account appears in the lesson's example chart of accounts?","options":["Customer credit scores","Suspense","Branch opening hours","Staff passwords"],"correct":1,"explanation":"The lesson's examples are cash, loans, customer deposits, fee income and suspense."},
    {"section":"Chart of accounts and ledgers","question":"A developer suggests posting each customer's transactions directly to one general ledger line and dropping per-customer records. What is lost?","options":["The chart of accounts, which needs one line per customer","Double entry, which is only possible in subledgers","Journal entries, which only exist in subledgers","Subledgers, the per-customer detail that rolls up into it"],"correct":3,"explanation":"Subledgers, such as one per customer account, hold the detail and roll up into the general ledger."},
    {"section":"Pending and posted, value and posting dates","question":"What are the ledger and available balances now?","options":["Ledger $770, available $770","Ledger $850, available $770","Ledger $850, available $850","Ledger $770, available $850"],"correct":1,"explanation":"Only posted entries change the ledger: 1,000 - 200 + 50 = 850. The pending hold reduces only the available balance: 850 - 80 = 770.","code":"Account 61-004, as at 04 Jun\nOpening ledger balance                  $1,000.00\nposted   02 Jun  card purchase          -$200.00\nposted   03 Jun  incoming transfer       +$50.00\npending  04 Jun  card auth (hold)        -$80.00"},
    {"section":"Pending and posted, value and posting dates","question":"For this entry, which date says when it was recorded and which governs interest?","options":["Posting date 03 Jun; value date 01 Jun governs interest","Value date 03 Jun; posting date 01 Jun governs interest","Posting date 03 Jun; it also governs interest","Value date 01 Jun; the posting date is not set yet"],"correct":0,"explanation":"The posting date is when the entry is recorded; the value date is when the money is considered to move for interest and balance purposes. They can differ.","code":"Entry   E-7781  incoming payment  +$1,200.00\n  account                       61-004\n  entry recorded in ledger      03 Jun\n  money considered moved        01 Jun\nstatus: posted"},
    {"section":"Pending and posted, value and posting dates","question":"Which row is pending rather than posted?","options":["1","2","3","4"],"correct":2,"explanation":"A pending transaction is known but not yet recorded in the ledger. Only row 3 has no entries.","code":"row  description        amount     ledger entries\n1    salary credit      +$2,400    Cr Customer deposits (recorded)\n2    ATM withdrawal       -$60     Dr Customer deposits (recorded)\n3    card auth at store   -$35     none yet\n4    monthly fee           -$5     Dr Customer deposits (recorded)"},
    {"section":"Pending and posted, value and posting dates","question":"A $90 hold is placed on an account with a $600 ledger balance. Which statement is true?","options":["Ledger becomes $510 and available stays $600","Both balances become $510","Available becomes $510 and ledger stays $600","Both stay at $600 until the value date"],"correct":2,"explanation":"Holds reduce the available balance without changing the ledger balance."},
    {"section":"Pending and posted, value and posting dates","question":"What makes a transaction \"posted\"?","options":["The customer has been told about it","Its value date has been reached","A hold has been placed on the funds","Its entries have been recorded in the ledger"],"correct":3,"explanation":"A posted transaction has its entries recorded; a pending one is known but not yet recorded."},
    {"section":"Example: an internal transfer","question":"What are the balances after this transfer posts?","options":["A $1,000, B $500","A $650, B $500","A $650, B $850","A $1,350, B $150"],"correct":2,"explanation":"When it posts, A is debited $350 and B credited $350: A 1,000 - 350 = 650, B 500 + 350 = 850. The total stays $1,500.","code":"Before:  A $1,000.00   B $500.00\nTransfer: A -> B  $350.00\n  initiated   09:00\n  validated   09:00\n  posted      09:01"},
    {"section":"Example: an internal transfer","question":"The core system crashed mid-transfer. What does this state show?","options":["Total $1,500; the transfer is just slower","Total $1,500; B's credit is only pending","Total $1,700; B was credited twice","Total $1,300; the entries did not commit atomically"],"correct":3,"explanation":"800 + 500 = 1,300, so $200 has left A without reaching B. The two entries must commit atomically so the total stays at $1,500.","code":"Transfer T-88  A -> B  $200.00\n  Dr A's deposit liability  $200.00   COMMITTED\n  Cr B's deposit liability  $200.00   NOT COMMITTED\nBalances now:  A $800.00   B $500.00\nTotal customer balances: ?"},
    {"section":"Example: an internal transfer","question":"Which journal entry records this transfer in the bank's ledger?","options":["Dr B's deposits $120, Cr A's deposits $120","Dr A's deposits $120, Cr B's deposits $120","Dr Cash $120, Cr A's deposits $120","Dr B's deposits $120, Cr Cash $120"],"correct":0,"explanation":"The payer's deposit liability is debited (it falls) and the payee's is credited (it rises). No cash moves in an internal transfer.","code":"Customer B moves $120.00 to customer A\nBoth accounts are held at this bank\nNo fees apply\nNo holds are involved\nStatus: ready to post"},
    {"section":"Example: an internal transfer","question":"Where do the balances stand at each step of this transfer?","options":["A $1,000, B $500 until step 3, then A $800, B $700","A $800, B $700 from step 2 onward","A $800, B $700 from step 1 onward","A $1,000, B $500 until step 4, then A $800, B $700"],"correct":0,"explanation":"While the transfer is initiated and validated both balances stay unchanged. They change when it posts, and it then completes.","code":"A $1,000   B $500      transfer A -> B  $200\nstep 1  initiated\nstep 2  validated\nstep 3  posted\nstep 4  completed"},
    {"section":"Example: an internal transfer","question":"Which statement about the lesson's internal transfer example is false?","options":["Total customer balances stay at $1,500","Both entries commit atomically","The bank's cash account is debited $200","Fees and holds are ignored"],"correct":2,"explanation":"The ledger entries are a debit to A's deposit liability and a credit to B's. No cash account is involved."},
    {"section":"Trial balance and reconciliation","question":"What does this trial balance show?","options":["Debits $25,400, credits $25,395: out by $5","Debits $25,400, credits $25,400: it balances","Debits $25,395, credits $25,400: out by $5","Debits $20,400, credits $25,400: out by $5,000"],"correct":1,"explanation":"Debits 20,400 + 5,000 = 25,400; credits 25,395 + 5 = 25,400. Total debits equal total credits, so it balances.","code":"Account              Debit       Credit\nCash                 $20,400\nLoans                 $5,000\nCustomer deposits                $25,395\nFee income                            $5\nTotals               ?           ?"},
    {"section":"Trial balance and reconciliation","question":"This trial balance doesn't balance. Which explanation fits the difference?","options":["A $200 credit entry is missing or wrong","A $200 debit entry is missing or wrong","A $5 fee was posted twice","Nothing; a $200 gap is within tolerance"],"correct":0,"explanation":"Debits exceed credits by 25,400 - 25,200 = 200, so a $200 credit is missing or an entry is wrong, for example a transfer posted on the debit side only.","code":"Account              Debit       Credit\nCash                 $20,400\nLoans                 $5,000\nCustomer deposits                $25,195\nFee income                            $5\nTotals               $25,400     $25,200"},
    {"section":"Trial balance and reconciliation","question":"The trial balance balances. Why is customer C still complaining?","options":["The entry balances but credits the wrong account","The trial balance must be out by $200","C's subledger is fine, the complaint is wrong","A's debit should have been a credit"],"correct":0,"explanation":"A trial balance only checks that total debits equal total credits. An entry posted to the wrong account still balances, so reconciliation against other records is needed.","code":"Transfer from A ($200) intended for customer C\nJE-77  Dr A's deposits  $200.00\n       Cr B's deposits  $200.00\nTrial balance: debits = credits\nCustomer C: \"my $200 never arrived\""},
    {"section":"Trial balance and reconciliation","question":"Reconciling card settlements for 02 Jul. What is the difference to investigate?","options":["None; the totals agree","$42.25 in the ledger but not the report","$42.25 in the report but not the ledger","$547.75, the report's whole total"],"correct":2,"explanation":"547.75 - 505.50 = 42.25: item S-4 is in the processor report but missing from the ledger. Reconciliation investigates differences like this.","code":"Ledger (card settlements)   Processor report\n  S-1   $120.00               S-1   $120.00\n  S-2    $75.50               S-2    $75.50\n  S-3   $310.00               S-3   $310.00\n                              S-4    $42.25\nTotals  $505.50                    $547.75"},
    {"section":"Trial balance and reconciliation","question":"What is the difference between a trial balance and reconciliation?","options":["Both compare the ledger with processor reports","Trial balance: debits vs credits; reconciliation: ledger vs other records","Trial balance: ledger vs statements; reconciliation: debits vs credits","Reconciliation only runs when the trial balance fails to balance"],"correct":1,"explanation":"A trial balance lists every ledger account's balance and checks that debits equal credits. Reconciliation compares the ledger with records such as processor reports and bank statements."},
    {"section":"Practical: double-entry practice","question":"After all five practical transactions, starting from zero, what does the trial balance total on each side?","options":["$810 debits, $810 credits","$395 debits, $395 credits","$400 debits, $400 credits","$500 debits, $500 credits"],"correct":2,"explanation":"The trial balance lists account balances: cash 500 - 100 = 400 debit; deposits 500 - 100 - 200 + 200 - 5 + 5 = 400 credit; fee income 0. $810 is the sum of all lines, not balances.","code":"1  $500 cash deposit         Dr Cash 500             Cr Deposits 500\n2  $100 ATM withdrawal       Dr Deposits 100         Cr Cash 100\n3  $200 internal transfer    Dr A's deposits 200     Cr B's deposits 200\n4  $5 monthly fee            Dr Deposits 5           Cr Fee income 5\n5  reversal of the fee       Dr Fee income 5         Cr Deposits 5"},
    {"section":"Practical: double-entry practice","question":"A learner records the fee reversal like this. What is wrong?","options":["It repeats the fee instead of posting the opposite","Nothing; a reversal repeats the original","It should delete line 4 rather than add line 5","It should only debit fee income, with no credit"],"correct":0,"explanation":"A reversal offsets an earlier transaction, so it posts the opposite entries: Dr fee income 5, Cr deposits 5. Repeating the entry charges the customer twice.","code":"4  $5 monthly fee       Dr Deposits 5      Cr Fee income 5\n5  fee reversal         Dr Deposits 5      Cr Fee income 5\nLearner's note: \"reversal posted\"\nEffect on the customer: -$10.00\nEffect on fee income:   +$10.00"},
    {"section":"Practical: double-entry practice","question":"What is the net balance of fee income after the fee and its reversal?","options":["$0.00","$5.00 credit","$5.00 debit","$10.00 credit"],"correct":0,"explanation":"Fee income is credited $5 then debited $5, so its net balance is zero; the reversal fully offsets the fee.","code":"JE-4  monthly fee\n  Dr Customer deposits   $5.00\n  Cr Fee income          $5.00\nJE-5  reversal of JE-4\n  Dr Fee income          $5.00\n  Cr Customer deposits   $5.00"},
    {"section":"Practical: double-entry practice","question":"In the practical, which account is credited when recording the $5 monthly fee?","options":["Fee income","Customer deposits","Cash","Loans"],"correct":0,"explanation":"The fee reduces the customer's deposit liability (a debit) and is credited to fee income."},
    {"section":"Practical: double-entry practice","question":"Which practical transaction changes the bank's cash account?","options":["The $200 internal transfer","The $5 monthly fee","The $100 ATM withdrawal","The reversal of the fee"],"correct":2,"explanation":"Only cash deposits and withdrawals touch cash. The transfer, fee and reversal move amounts between deposit and income accounts."},
    {"section":"Level 1 exit criteria","question":"According to Level 1's exit criteria, how should you account for a transaction's financial impact?","options":["With single-entry records of the customer side","With double-entry records","With a monthly summary of balances only","With the card network's settlement report"],"correct":1,"explanation":"Level 1 ends with being able to account for transactions' financial impact with double-entry records."},
    {"section":"Level 1 exit criteria","question":"Which set matches the Level 1 exit criteria?","options":["Price loans, audit banks, build card networks","Run a bank branch, approve loans, set rates","Explain banks, classify and trace transactions, record them","Design fraud models, write parsers, run settlements"],"correct":2,"explanation":"The criteria are: explain how banks operate, classify transactions, describe their lifecycles, and account for their financial impact with double-entry records."},
    {"section":"Double-entry bookkeeping","question":"For the bank, what decreases a liability account such as customer deposits?","options":["A credit","A debit","A hold","A later value date"],"correct":1,"explanation":"A liability account increases with a credit and decreases with a debit."},
    {"section":"Pending and posted, value and posting dates","question":"What is the ledger balance of this account?","options":["$250.00","$1,250.00","$1,300.00","$300.00"],"correct":0,"explanation":"A pending transaction is known but not yet recorded in the ledger, so only the posted purchase counts: 300 - 50 = 250.","code":"Account 61-090\nOpening ledger balance                     $300.00\nposted   10 Jun  card purchase              -$50.00\npending  11 Jun  incoming transfer       +$1,000.00\n         (known, entries not yet recorded)"},
    {"section":"Why should you know this?","question":"A developer proposes updating each customer's balance field directly, with no journal entries. Why does that break the ledger as the source of truth?","options":["Balances can't be shown to customers without entries","Without debit and credit lines, nothing proves debits equal credits","Journal entries are only needed for interest posting","The general ledger can only hold cash accounts"],"correct":1,"explanation":"Journal entries are the debit and credit lines recorded for each transaction; the ledger is trusted because total debits always equal total credits, which a trial balance checks."},
  ] as SeedQuestion[]).map(retireAt([4,11,12,14,15,16,19,21,30,32,36,37,38,46,50])),
};
