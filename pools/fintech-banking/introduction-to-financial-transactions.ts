import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "introduction-to-financial-transactions",
  "idPrefix": "fin.txn",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why do you need a shared vocabulary for transactions?",
      "options": ["Transactions are rare in most products", "Only accountants work with transactions", "Every banking feature creates or reports on them", "It only helps the marketing team"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Should a balance inquiry create a ledger entry?",
      "options": [
        "Yes, always",
        "Only on weekends",
        "No, it's non-monetary",
        "Only for loans"
      ],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "What is a monetary transaction?",
      "options": [
        "One that changes a balance",
        "One that changes an address",
        "One that changes a PIN",
        "One that shows a balance"
      ],
      "correct": 0,
      "explanation": "Monetary."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "Which is a non-monetary transaction?",
      "options": [
        "A cash withdrawal",
        "A card purchase",
        "A PIN change",
        "A loan repayment"
      ],
      "correct": 2,
      "explanation": "Non-monetary."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "Which is a monetary transaction?",
      "options": [
        "A deposit",
        "A balance inquiry",
        "An address change",
        "A PIN change"
      ],
      "correct": 0,
      "explanation": "Monetary."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "From the account holder's view, what does a debit do?",
      "options": [
        "Increases their balance",
        "Reduces their balance",
        "Changes their address",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Debit."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "From the account holder's view, what does a credit do?",
      "options": [
        "Reduces their balance",
        "Closes the account",
        "Nothing",
        "Increases their balance"
      ],
      "correct": 3,
      "explanation": "Credit."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Both accounts are at the same bank. Which classification?",
      "options": [
        "Off-us",
        "Cross-border",
        "On-us",
        "Pull"
      ],
      "correct": 2,
      "explanation": "Institution."
    },
    {
      "section": "Ways to classify transactions",
      "question": "The two accounts are at different banks. Which classification?",
      "options": [
        "On-us",
        "Non-monetary",
        "Off-us",
        "Batch"
      ],
      "correct": 2,
      "explanation": "Institution."
    },
    {
      "section": "Ways to classify transactions",
      "question": "The payer initiates the payment. Which initiation type?",
      "options": [
        "Pull",
        "Batch",
        "Push",
        "Offline"
      ],
      "correct": 2,
      "explanation": "Push."
    },
    {
      "section": "Ways to classify transactions",
      "question": "The payee collects with the payer's authority. Which initiation type?",
      "options": [
        "Push",
        "On-us",
        "Pull",
        "Gross"
      ],
      "correct": 2,
      "explanation": "Pull."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Payments collected and processed together at set times are processed how?",
      "options": [
        "In real time",
        "Offline only",
        "Gross only",
        "In batch"
      ],
      "correct": 3,
      "explanation": "Batch."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Which classification describes ATM, POS, mobile, web, branch or API?",
      "options": [
        "Channel",
        "Geography",
        "Settlement",
        "Currency"
      ],
      "correct": 0,
      "explanation": "Channel."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Domestic vs cross-border describes which dimension?",
      "options": [
        "Direction",
        "Channel",
        "Frequency",
        "Geography"
      ],
      "correct": 3,
      "explanation": "Geography."
    },
    {
      "section": "Ways to classify transactions",
      "question": "One-time, recurring or scheduled describes which dimension?",
      "options": [
        "Frequency",
        "Settlement",
        "Currency",
        "Direction"
      ],
      "correct": 0,
      "explanation": "Frequency."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Gross vs net describes which dimension?",
      "options": [
        "Settlement",
        "Channel",
        "Initiation",
        "Currency"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Single vs multi-currency describes which dimension?",
      "options": [
        "Currency",
        "Geography",
        "Direction",
        "Channel"
      ],
      "correct": 0,
      "explanation": "Currency."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Online vs offline (where supported) describes which dimension?",
      "options": [
        "Channel",
        "Frequency",
        "Authorization",
        "Settlement"
      ],
      "correct": 2,
      "explanation": "Authorization."
    },
    {
      "section": "Ways to classify transactions",
      "question": "A card swipe at a supermarket terminal is which channel?",
      "options": [
        "ATM",
        "Branch",
        "POS",
        "API"
      ],
      "correct": 2,
      "explanation": "Point of sale."
    },
    {
      "section": "Common transaction types",
      "question": "Adding physical cash to an account is what?",
      "options": [
        "A cash withdrawal",
        "A direct debit",
        "A cash deposit",
        "A refund"
      ],
      "correct": 2,
      "explanation": "Cash deposit."
    },
    {
      "section": "Common transaction types",
      "question": "Moving funds within one bank is what?",
      "options": [
        "An interbank transfer",
        "A wire",
        "A chargeback",
        "An internal transfer"
      ],
      "correct": 3,
      "explanation": "Internal."
    },
    {
      "section": "Common transaction types",
      "question": "Moving funds between banks is what?",
      "options": [
        "An internal transfer",
        "An interbank transfer",
        "A balance inquiry",
        "Interest posting"
      ],
      "correct": 1,
      "explanation": "Interbank."
    },
    {
      "section": "Common transaction types",
      "question": "An ACH payment the sender initiates is what?",
      "options": [
        "An ACH credit",
        "An ACH debit",
        "A chargeback",
        "A standing order only"
      ],
      "correct": 0,
      "explanation": "ACH credit."
    },
    {
      "section": "Common transaction types",
      "question": "An authorized ACH collection is what?",
      "options": [
        "An ACH credit",
        "An ACH debit",
        "A wire",
        "A deposit"
      ],
      "correct": 1,
      "explanation": "ACH debit."
    },
    {
      "section": "Common transaction types",
      "question": "A scheduled instruction the customer set up to pay the same amount regularly is what?",
      "options": [
        "A standing order",
        "A direct debit",
        "A chargeback",
        "A reversal"
      ],
      "correct": 0,
      "explanation": "Standing order."
    },
    {
      "section": "Common transaction types",
      "question": "An authorized collection from an account by a company, such as a utility, is what?",
      "options": [
        "A standing order",
        "A wire",
        "A direct debit",
        "A refund"
      ],
      "correct": 2,
      "explanation": "Direct debit."
    },
    {
      "section": "Common transaction types",
      "question": "Paying a service provider such as an electricity company is what?",
      "options": [
        "A loan disbursement",
        "A bill payment",
        "Interest posting",
        "A chargeback"
      ],
      "correct": 1,
      "explanation": "Bill payment."
    },
    {
      "section": "Common transaction types",
      "question": "Standing order vs direct debit: who initiates each?",
      "options": ["Both are set up and initiated by the payee", "Standing order: payer; direct debit: payee collects", "Both are set up and initiated by the payer", "Neither — the bank initiates both of them"],
      "correct": 1,
      "explanation": "Initiation."
    },
    {
      "section": "More transaction types",
      "question": "Distributing salaries to employees is what?",
      "options": [
        "Payroll",
        "Loan disbursement",
        "Refund",
        "Fee assessment"
      ],
      "correct": 0,
      "explanation": "Payroll."
    },
    {
      "section": "More transaction types",
      "question": "Paying out approved loan funds is what?",
      "options": [
        "A loan repayment",
        "Interest posting",
        "A loan disbursement",
        "Payroll"
      ],
      "correct": 2,
      "explanation": "Disbursement."
    },
    {
      "section": "More transaction types",
      "question": "Paying principal, interest or fees on a loan is what?",
      "options": [
        "A loan disbursement",
        "A refund",
        "A chargeback",
        "A loan repayment"
      ],
      "correct": 3,
      "explanation": "Repayment."
    },
    {
      "section": "More transaction types",
      "question": "Converting one currency to another is what?",
      "options": [
        "A reversal",
        "A fee assessment",
        "Foreign exchange",
        "A balance inquiry"
      ],
      "correct": 2,
      "explanation": "FX."
    },
    {
      "section": "More transaction types",
      "question": "A dispute-related return under card network rules is what?",
      "options": [
        "A chargeback",
        "A refund",
        "A reversal",
        "A standing order"
      ],
      "correct": 0,
      "explanation": "Chargeback."
    },
    {
      "section": "More transaction types",
      "question": "Applying earned or charged interest is what?",
      "options": [
        "Interest posting",
        "Fee assessment",
        "Refund",
        "Payroll"
      ],
      "correct": 0,
      "explanation": "Interest posting."
    },
    {
      "section": "More transaction types",
      "question": "Applying a charge to an account is what?",
      "options": [
        "Interest posting",
        "A chargeback",
        "Fee assessment",
        "A deposit"
      ],
      "correct": 2,
      "explanation": "Fees."
    },
    {
      "section": "More transaction types",
      "question": "Retrieving a balance without moving funds is what?",
      "options": [
        "A withdrawal",
        "A transfer",
        "A balance inquiry",
        "A reversal"
      ],
      "correct": 2,
      "explanation": "Inquiry."
    },
    {
      "section": "Refunds versus reversals",
      "question": "Who usually initiates a refund?",
      "options": ["The card network", "The central bank", "The regulator", "The merchant"],
      "correct": 3,
      "explanation": "Refund."
    },
    {
      "section": "Refunds versus reversals",
      "question": "What does a reversal do?",
      "options": ["Creates a new loan for the customer", "Offsets an earlier transaction, often after an error", "Increases fees on the customer's account", "Closes the customer's account"],
      "correct": 1,
      "explanation": "Reversal."
    },
    {
      "section": "Refunds versus reversals",
      "question": "How is a refund usually recorded?",
      "options": ["As a new transaction linked to the original", "By deleting the original transaction", "By editing the original amount in place", "It isn't recorded in the ledger at all"],
      "correct": 0,
      "explanation": "Linked transaction."
    },
    {
      "section": "Refunds versus reversals",
      "question": "A monthly subscription charged automatically is which kind of payment?",
      "options": [
        "Scheduled once",
        "Batch only",
        "Cross-border only",
        "Recurring"
      ],
      "correct": 3,
      "explanation": "Recurring."
    },
    {
      "section": "Refunds versus reversals",
      "question": "A payment set to run once next Friday is which kind?",
      "options": [
        "Recurring",
        "Pull",
        "Scheduled",
        "Reversal"
      ],
      "correct": 2,
      "explanation": "Scheduled."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "Why does every transaction need a unique identifier?",
      "options": ["For marketing and loyalty programmes", "To set the interest rate on the payment", "So it can be found and never processed twice", "It doesn't actually need one"],
      "correct": 2,
      "explanation": "Identifier."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "Which timestamps should a transaction record?",
      "options": ["Only the customer's date of birth", "Only the date the bank was founded", "When it was created, posted and settled", "None — timestamps aren't stored"],
      "correct": 2,
      "explanation": "Timestamps."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "What do references link a transaction to?",
      "options": ["The bank's logo and its branding", "The branch manager who approved it", "The instruction, original or network", "Nothing — references are only labels"],
      "correct": 2,
      "explanation": "References."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "What does a status show?",
      "options": ["Where it is in its lifecycle", "The customer's credit score", "The branch's address", "The account's interest rate"],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "A refund needs to point back to the purchase it refunds. What does it use?",
      "options": ["A new customer number for the refund", "A reference to the original transaction", "The bank's SWIFT code, and nothing else", "Nothing — refunds aren't linked"],
      "correct": 1,
      "explanation": "Linking."
    },
    {
      "section": "Practical: classify 30 transactions",
      "question": "In the practical, which four attributes do you classify each transaction by?",
      "options": ["Colour, size, weight and shape", "Type, channel, parties and impact", "Only the amount of each transaction", "Only the date of each transaction"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: classify 30 transactions",
      "question": "In the practical, what else should you note about the transactions?",
      "options": ["Which transactions look the prettiest", "Which banks have the best mobile apps", "Which are non-monetary or create several entries", "Nothing more beyond the classification"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Ways to classify transactions",
      "question": "A customer pays a friend at another bank using a mobile app, and the friend's bank is in the same country. Which classification fits?",
      "options": ["Off-us, domestic, push, mobile", "On-us, cross-border, pull, branch", "Non-monetary, domestic, push", "Batch, branch, pull, cross-border"],
      "correct": 0,
      "explanation": "Classification."
    },
    {
      "section": "Why should you know this?",
      "question": "Support asks the difference between a refund and a reversal. Why should you know it?",
      "options": ["They're processed and recorded differently", "They're identical in every way", "Neither of them moves any money", "Only the regulators care about it"],
      "correct": 0,
      "explanation": "Use case 3."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"A tester files this ticket. What is wrong with the expected result?","options":["The entry should be for the balance shown, not $0.00","A balance inquiry is non-monetary, so no entry is expected","The entry should be pending first, then posted at day end","The inquiry should debit a fee before showing the balance"],"correct":1,"explanation":"A balance inquiry retrieves a balance without moving funds, so it is non-monetary and should not create a ledger entry. The actual result is correct.","code":"TICKET QA-212\nStep 1: Log in to the mobile app as customer C-104\nStep 2: Open \"Accounts\" and request the current balance\nExpected: one ledger entry of $0.00 is posted for the inquiry\nActual:   balance shown, no ledger entry created"},
    {"section":"Why should you know this?","question":"You are designing a payments API. Which response field set covers what the lesson says every transaction needs?","options":["A, since amount and currency define a payment","B, since timestamps and status cover the lifecycle","D, since a reference makes an identifier redundant","C, since it has an id, timestamps, references and status"],"correct":3,"explanation":"The lesson lists four needs: a unique identifier, timestamps (created, posted, settled), references (instruction, original, network) and a status. Only C has all four.","code":"A: { id, amount, currency }\nB: { id, created_at, posted_at, settled_at, status }\nC: { id, created_at, posted_at, settled_at,\n     original_ref, network_ref, status }\nD: { amount, created_at, status, original_ref }"},
    {"section":"Why should you know this?","question":"Which statement about why this topic matters is false?","options":["A balance inquiry can be identified as non-monetary","Choosing identifiers and statuses is part of API design","Every banking feature creates, changes or reports on them","Refunds and reversals are two names for one thing"],"correct":3,"explanation":"The lesson's third use case is explaining the difference between a refund and a reversal; they are not the same thing."},
    {"section":"Monetary and non-monetary transactions","question":"How many entries in this account log are monetary transactions?","options":["2","3","4","6"],"correct":1,"explanation":"The withdrawal, the card purchase and the interest posting change the balance. The PIN change, inquiry and address change move no money.","code":"09:02  ATM cash withdrawal          $60.00\n09:15  PIN change                     -\n10:40  Balance inquiry (app)          -\n11:05  Card purchase                $23.50\n12:30  Address change                 -\n23:59  Interest posting              $0.42"},
    {"section":"Monetary and non-monetary transactions","question":"From the account holder's view, what is the closing balance?","options":["$635.00","$965.00","$365.00","$335.00"],"correct":0,"explanation":"For the account holder a debit reduces the balance and a credit increases it: 500 - 120 + 300 - 45 = 635. $365 comes from swapping the meaning of debit and credit.","code":"Opening balance                  $500.00\n03 May  Debit   Grocery store    $120.00\n04 May  Credit  Salary           $300.00\n06 May  Debit   Phone bill        $45.00\nClosing balance                   ?"},
    {"section":"Monetary and non-monetary transactions","question":"Which line in this statement has the direction wrong, from the account holder's view?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":2,"explanation":"A refund adds money back, so it increases the balance and is a credit to the account holder. Line 3 shows it as a debit.","code":"Line  Description             Direction   Effect on balance\n1     Cash deposit            Credit      +$200.00\n2     ATM cash withdrawal     Debit       -$40.00\n3     Refund from merchant    Debit       +$15.00\n4     Monthly fee             Debit       -$5.00"},
    {"section":"Monetary and non-monetary transactions","question":"A customer changes their PIN at an ATM, then checks their balance there. How many balance-changing transactions occurred?","options":["One, the PIN change","One, the balance check","Two, one for each action","None"],"correct":3,"explanation":"A PIN change and a balance inquiry are both non-monetary: neither moves money, so the balance is unchanged."},
    {"section":"Ways to classify transactions","question":"How is this transaction classified by institution, geography and initiation?","options":["On-us, domestic, push","On-us, domestic, pull","Off-us, domestic, pull","On-us, cross-border, pull"],"correct":1,"explanation":"Both accounts are at the same bank (on-us) in one country (domestic), and the payee collects with authority, which is pull.","code":"{\n  \"payer_bank\": \"Northbank\",  \"payer_country\": \"UK\",\n  \"payee_bank\": \"Northbank\",  \"payee_country\": \"UK\",\n  \"initiated_by\": \"payee\",\n  \"authority\": \"signed collection mandate MD-7781\"\n}"},
    {"section":"Ways to classify transactions","question":"Which classification fits this transfer?","options":["Off-us, cross-border, push, multi-currency","On-us, cross-border, push, single currency","Off-us, domestic, pull, multi-currency","Off-us, cross-border, pull, single currency"],"correct":0,"explanation":"Different banks make it off-us, different countries make it cross-border, the payer sends it (push), and GBP to EUR makes it multi-currency.","code":"{\n  \"payer_bank\": \"Northbank\",   \"payer_country\": \"UK\",\n  \"payee_bank\": \"Rheinbank\",   \"payee_country\": \"DE\",\n  \"debit_currency\": \"GBP\",     \"credit_currency\": \"EUR\",\n  \"initiated_by\": \"payer\",     \"channel\": \"web\"\n}"},
    {"section":"Ways to classify transactions","question":"This reference table has one column's name missing. Which classification dimension is it?","options":["Channel","Initiation","Geography","Processing"],"correct":0,"explanation":"ATM, POS, mobile, web, branch and API are the values of the channel dimension.","code":"txn_id   ?          frequency    settlement\nT-01     ATM        one-time     gross\nT-02     POS        one-time     net\nT-03     mobile     recurring    net\nT-04     API        scheduled    gross"},
    {"section":"Ways to classify transactions","question":"Which of these four transactions is a pull transaction?","options":["1","2","3","4"],"correct":1,"explanation":"Pull means the payee collects with authority, which is what the gym does. The other three are sent by the payer, which is push.","code":"Initiation review, week 23\n1. Customer sends $50 to a friend from the mobile app\n2. Gym collects the $30 membership with the member's authority\n3. Customer pays a wire to a supplier from online banking\n4. Employer sends salaries through an ACH credit file\nQuestion: which one is initiated by the payee?"},
    {"section":"Ways to classify transactions","question":"An analyst classified this transaction. Which value is wrong?","options":["institution","geography","channel","currency"],"correct":2,"explanation":"Paying at a store's card terminal is the POS channel, not ATM. Both parties at Northbank make it on-us; one country and one currency make it domestic and single-currency.","code":"Case: Customer at Northbank (US) pays a Northbank (US) merchant\n      by card at the store's terminal, in USD.\ninstitution:   on-us\ngeography:     domestic\nchannel:       ATM\ncurrency:      single"},
    {"section":"Ways to classify transactions","question":"Which pair of dimensions are both on the course's list of ways to classify transactions?","options":["Colour and merchant size","Customer age and channel","Settlement and customer income","Processing and authorization"],"correct":3,"explanation":"The list is financial impact, direction, institution, geography, initiation, processing, frequency, channel, settlement, currency and authorization."},
    {"section":"Common transaction types","question":"Which transaction type is this customer instruction?","options":["A standing order","A bill payment","A direct debit","An ACH debit"],"correct":0,"explanation":"A standing order is a scheduled instruction from the customer. A direct debit would be an authorized collection started by the payee.","code":"Instruction set up by: account holder J. Patel\nPay to:      Oak Lettings Ltd\nAmount:      $950.00\nSchedule:    1st of every month, from 01 Feb\nCreated via: branch"},
    {"section":"Common transaction types","question":"Which line in this log is an interbank transfer?","options":["1","2","3","4"],"correct":2,"explanation":"An interbank transfer moves funds between banks. Lines 1 and 2 stay within one bank (internal transfers) and line 4 is a cash deposit.","code":"Transfer log, Northbank, 14 Jun\n1  Move $300 from J. Patel checking to J. Patel savings, both at Northbank\n2  Move $300 from J. Patel (Northbank) to A. Cole (Northbank)\n3  Move $300 from J. Patel (Northbank) to A. Cole (Riverbank)\n4  Deposit $300 in notes at a Northbank branch\n(Riverbank is a separate bank)"},
    {"section":"Common transaction types","question":"How should each of these two ACH items be labelled?","options":["1 is an ACH credit, 2 is an ACH debit","1 is an ACH debit, 2 is an ACH credit","Both are ACH credits, both sent by firms","Both are ACH debits, both move funds"],"correct":0,"explanation":"An ACH credit is initiated by the sender of the money; an ACH debit is an authorized collection.","code":"ACH items received today\nItem 1: Initiated by Acme Corp\n        paying wages into employee accounts\nItem 2: Initiated by City Power\n        collecting the bill from a customer account\n        under the customer's authorization"},
    {"section":"Common transaction types","question":"A company collects money from a customer's account under the customer's authorization each month. Which two type names both describe such a collection?","options":["Standing order and wire transfer","Direct debit and ACH debit","ACH credit and bill payment","Internal transfer and standing order"],"correct":1,"explanation":"The lesson describes a direct debit as an authorized account collection and an ACH debit as an authorized collection."},
    {"section":"Common transaction types","question":"Which type is defined as removing funds via a branch or ATM?","options":["Direct debit","Interbank transfer","Fee assessment","Cash withdrawal"],"correct":3,"explanation":"A cash withdrawal removes funds via branch or ATM."},
    {"section":"More transaction types","question":"Which line in this loan account log is a loan disbursement?","options":["02 Jan","01 Feb, the $520.00 payment","01 Feb, the $25.00 charge","28 Feb"],"correct":0,"explanation":"A loan disbursement pays out approved loan funds. The 01 Feb payment is a loan repayment, the charge is a fee assessment and the 28 Feb line is interest posting.","code":"Loan L-5530, borrower A. Cole\n02 Jan  Approved funds of $10,000.00 paid to borrower's account\n01 Feb  Borrower pays $520.00 (principal $440.00, interest $80.00)\n01 Feb  Late payment charge of $25.00 applied\n28 Feb  Interest of $76.50 applied to the loan\nBalance outstanding after 28 Feb: see statement"},
    {"section":"More transaction types","question":"Which transaction type is this case?","options":["A refund","A reversal","A balance inquiry","A chargeback"],"correct":3,"explanation":"A chargeback is a dispute-related return under card network rules. A refund would be the merchant choosing to return the money.","code":"Case 4471\nCard purchase: $89.00 at online store, 12 Mar\nCustomer says the goods never arrived and the merchant won't answer.\nCustomer raises a dispute with their card issuer.\nFunds returned to customer under the card network's dispute rules."},
    {"section":"More transaction types","question":"How many of these lines are fee assessments?","options":["1","2","3","4"],"correct":1,"explanation":"Lines 1 and 3 apply a charge (fee assessment). Lines 2 and 5 are interest posting, which covers both earned and charged interest, and line 4 is a refund.","code":"1  Monthly account maintenance charge     -$5.00\n2  Interest earned on savings             +$1.20\n3  Overdraft charge                       -$15.00\n4  Merchant refund                        +$20.00\n5  Interest charged on overdraft          -$2.10"},
    {"section":"More transaction types","question":"What does this payments batch most likely represent?","options":["Payroll: distributing pay to employees","Three fee assessments on staff accounts","A loan disbursement to three borrowers","A chargeback on three card purchases"],"correct":0,"explanation":"Payroll distributes compensation; an employer sending ACH credits to employee IDs is a payroll run. The items add up to the $7,251.15 total.","code":"batch: ACME-2024-06-28\ntype:  ACH credit\nfrom:  Acme Corp operating account\nto:    3 employee accounts\n  E-101  $2,150.40   E-102  $1,980.00   E-103  $3,120.75\ntotal: $7,251.15"},
    {"section":"More transaction types","question":"Which statement is false?","options":["Interest posting can apply interest earned or charged","A loan repayment can pay principal, interest or fees","A balance inquiry retrieves a balance, moving nothing","A chargeback is the merchant's own choice to repay"],"correct":3,"explanation":"A chargeback is a dispute-related return under card network rules. A return the merchant chooses to make is a refund."},
    {"section":"Refunds versus reversals","question":"What does this pair of records show?","options":["A reversal, because it offsets T-9001","A refund, a new transaction linked to T-9001","A chargeback, because it is linked to T-9001","An edit of T-9001, whose amount is now zero"],"correct":1,"explanation":"A refund returns money the merchant already received, usually as a new transaction linked to the original. Here the merchant returns the money as T-9377, which references T-9001.","code":"T-9001  15 Mar  Card purchase      -$60.00\n        status: posted\nT-9377  20 Mar  ?                  +$60.00\n        status: posted\n        original_ref: T-9001\n        note: merchant returned money for goods sent back"},
    {"section":"Refunds versus reversals","question":"An engineer finds this in the log. What is the right way to deal with T-5521?","options":["Issue a refund from the biller","Delete T-5521 from the ledger","Edit T-5521's amount to $0.00","Post a reversal that offsets T-5521"],"correct":3,"explanation":"A reversal offsets an earlier transaction, often because it was an error. The bad entry stays on record and a new entry cancels its effect.","code":"Account 40-118 activity\nT-5520  10:02:11  Bill payment  -$75.00  posted\nT-5521  10:02:11  Bill payment  -$75.00  posted\nT-5522  14:30:00  Card purchase -$12.00  posted\nnote: T-5521 was created by an error in the retry logic;\n      the customer sent only one payment"},
    {"section":"Refunds versus reversals","question":"How are these two payment set-ups classified?","options":["A is recurring, B is scheduled","A is scheduled, B is recurring","Both are recurring payments","Both are one-time, unscheduled"],"correct":0,"explanation":"Recurring payments repeat on a schedule, such as a monthly subscription. Scheduled payments run once at a set future date.","code":"Set-up A\n  Pay StreamCo $12.99\n  On the 5th of every month, no end date\nSet-up B\n  Pay Harbor Tax Office $1,240.00\n  Once, on 15 Jun"},
    {"section":"Refunds versus reversals","question":"A $40 purchase was approved, but the merchant's terminal crashed before the sale completed. Which fits best?","options":["A refund, linked to the original purchase","A chargeback under card network rules","A reversal, as the transaction did not complete","A new card purchase for the same $40"],"correct":2,"explanation":"A reversal offsets an earlier transaction, often because it was an error or didn't complete. A refund is for money the merchant already received."},
    {"section":"Refunds versus reversals","question":"A UK customer pays a supplier in France in euros. How is it described?","options":["International, crossing borders and currencies","Domestic, as both parties are in Europe","Domestic, as the payer is in the UK","International only if the supplier is paid late"],"correct":0,"explanation":"Domestic transactions stay in one country; international ones cross borders and often currencies."},
    {"section":"Identifiers, timestamps, references and statuses","question":"Which required element is missing from this transaction record?","options":["A unique identifier","A creation timestamp","A reference to the network","A status"],"correct":3,"explanation":"The record has an identifier, timestamps and a network reference, but no status showing where it is in its lifecycle.","code":"{\n  \"id\": \"TXN-20240611-000384\",\n  \"created_at\": \"2024-06-11T09:14:02Z\",\n  \"posted_at\": \"2024-06-11T09:14:05Z\",\n  \"settled_at\": null,\n  \"network_ref\": \"NW-55102\"\n}"},
    {"section":"Identifiers, timestamps, references and statuses","question":"The client retries after a timeout. What should the system do with the second request?","options":["Post it as a second $250.00 payment","Give it a new id, then post both of them","Return PAY-7731 rather than post it again","Reject it and also delete the first one"],"correct":2,"explanation":"The unique identifier exists so a transaction can be found and never processed twice. The retry carries the same id, so it is matched to the first request.","code":"09:00:01  POST /payments  id=PAY-7731  amount=250.00\n09:00:31  client timeout, no response received\n09:00:32  POST /payments  id=PAY-7731  amount=250.00\n09:00:32  server: PAY-7731 already exists, status=posted\n09:00:32  -> ?"},
    {"section":"Identifiers, timestamps, references and statuses","question":"What does this record tell you about the transaction?","options":["It failed, as it has no settlement time","It is still pending and not in the ledger","It is posted but has not settled yet","It has settled, as posting implies it"],"correct":2,"explanation":"The posted timestamp and status show the entries are recorded. The empty settled timestamp shows settlement hasn't happened yet.","code":"id:          TXN-88120\ncreated_at:  2024-03-04 16:20\nposted_at:   2024-03-04 16:21\nsettled_at:  (empty)\nstatus:      posted"},
    {"section":"Identifiers, timestamps, references and statuses","question":"Which purchase does refund R-310 return money for?","options":["P-301, the first $42.00 purchase","P-302, the most recent purchase","P-303, the one named in original_ref","Both $42.00 purchases, split equally"],"correct":2,"explanation":"A reference links a transaction to the original transaction. R-310's original_ref points to P-303; the amount alone can't tell P-301 and P-303 apart.","code":"id      type       amount    original_ref   network_ref\nP-301   purchase   -$42.00   -              NW-1001\nP-302   purchase   -$18.00   -              NW-1002\nP-303   purchase   -$42.00   -              NW-1003\nR-310   refund     +$42.00   P-303          NW-1077"},
    {"section":"Identifiers, timestamps, references and statuses","question":"Which statement about transaction references is true?","options":["They replace the need for a unique identifier","They can link to the instruction, original or network","They only ever point to the payment network","They are set by the customer and must be unique"],"correct":1,"explanation":"References link a transaction to the customer's instruction, the original transaction or the payment network. The unique identifier is a separate requirement."},
    {"section":"Identifiers, timestamps, references and statuses","question":"Which three moments does the lesson say a transaction's timestamps should capture?","options":["Requested, approved and archived","Created, viewed and closed","Created, posted and settled","Opened, routed and reported"],"correct":2,"explanation":"Every transaction needs timestamps for when it was created, posted and settled."},
    {"section":"Practical: classify 30 transactions","question":"One row from a classification exercise is shown. Which field is wrong?","options":["type","channel","institution","impact"],"correct":2,"explanation":"The customer and merchant are at different banks, so the transaction is off-us, as in the lesson's own example.","code":"Txn: Card purchase at a supermarket POS\nParticipants: customer at Northbank, merchant at Riverbank\ntype:        card purchase\nchannel:     POS\ninstitution: on-us\nimpact:      monetary, debit to the customer"},
    {"section":"Practical: classify 30 transactions","question":"In this extract from the list of 30, how many transactions are non-monetary?","options":["2","3","4","1"],"correct":1,"explanation":"The address change, balance inquiry and PIN change don't move money. The standing order, payroll credit and fee all change a balance.","code":"1  Address change made in the mobile app\n2  Standing order of $200 to a landlord\n3  Balance inquiry at an ATM\n4  Payroll credit of $2,400\n5  PIN change at a branch\n6  $3 fee assessment"},
    {"section":"Practical: classify 30 transactions","question":"Which row classifies this transaction the way the practical asks?","options":["Cash withdrawal, ATM, off-us, monetary debit to the customer","Cash withdrawal, branch, on-us, monetary credit to the customer","Balance inquiry, ATM, off-us, non-monetary for the customer","Cash deposit, ATM, off-us, monetary credit to the customer"],"correct":0,"explanation":"Removing cash is a withdrawal through the ATM channel; two different banks make it off-us, and it reduces the customer's balance, a debit.","code":"Transaction 17 of 30\nWho:     customer of Northbank\nWhere:   an ATM owned by Riverbank\nWhat:    takes out $100.00 in notes\nResult:  customer's account balance falls by $100.00"},
    {"section":"Practical: classify 30 transactions","question":"Why does the practical ask you to note which transactions are non-monetary?","options":["Because they should be excluded from all records","Because they don't move money, unlike monetary ones","Because only they need a unique identifier","Because they always create two ledger entries"],"correct":1,"explanation":"The lesson distinguishes monetary transactions, which change a balance, from non-monetary ones, which don't move money; the practical asks you to spot them."},
    {"section":"Monetary and non-monetary transactions","question":"Which pair are both non-monetary transactions?","options":["A cash deposit and a PIN change","A balance inquiry and a fee assessment","A change of address and a PIN change","A balance inquiry and interest posting"],"correct":2,"explanation":"A non-monetary transaction doesn't move money; the lesson's examples are a balance inquiry, a change of address and a PIN change. Deposits, fees and interest all change a balance."},
    {"section":"Ways to classify transactions","question":"A payment is processed the moment it is submitted rather than collected into a file for later. Which dimension is being described?","options":["Frequency","Initiation","Settlement","Processing"],"correct":3,"explanation":"The processing dimension covers real-time, near-real-time or batch handling."},
  ] as SeedQuestion[]).map(retireAt([1,2,5,6,7,36,38,42,43,44,45,46,47,48,50])),
};
