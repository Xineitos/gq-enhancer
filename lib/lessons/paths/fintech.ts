import type { Lesson } from "../types";

// Custom course (not GQ): Fintech: Banking & Transaction Processing. Written from the course document provided by the team.
// Generated from structured data (scripts/custom-courses) — edit the lesson text here directly.
export const fintechLessons: Lesson[] = [
  {
    "slug": "introduction-to-banking-and-financial-services",
    "title": "Introduction to Banking and Financial Services",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Every fintech feature you build sits inside a system of banks, regulators and payment networks. If you don't know who does what, you'll build software that breaks the rules it must respect, and a broken rule can mean fines or a regulator shutting the product down. Use case 1: You're adding bank transfers to an app and need to know which institution actually holds the customer's money. Use case 2: A product manager asks whether a neobank can do everything a commercial bank does, and you can explain the difference. Use case 3: You map a country's financial ecosystem before designing a payments product, so you know which parties you must integrate with. This course assumes no financial knowledge and starts here."
      },
      {
        "heading": "Money and its functions",
        "content": "Banking grew up to keep money safe, move it between people and lend it to those who need it. Modern financial services add digital channels, cards, instant payments and software-driven products on top of the same three jobs money does: 1. Medium of exchange — people accept it in return for goods and services. 2. Unit of account — prices, debts and balances are measured in it. 3. Store of value — it holds value over time so you can spend it later."
      },
      {
        "heading": "Types of banks",
        "content": "Banks are not all the same: 1. Commercial bank — takes deposits from individuals and businesses, makes loans and provides payment services. 2. Central bank — the country's monetary authority; it issues currency, sets monetary policy, holds reserves for commercial banks and usually oversees payment systems. 3. Investment bank — helps companies and governments raise capital, advises on deals and trades securities. 4. Retail banking — the part of a bank serving individuals with accounts, cards and personal loans. 5. Corporate banking — the part serving businesses with financing and cash management."
      },
      {
        "heading": "Other financial institutions",
        "content": "Many organisations provide financial services without being traditional banks: 1. Credit unions — member-owned cooperatives that take deposits and lend to their members. 2. Non-bank financial institutions — firms such as lenders, insurers and money transfer companies that offer some financial services but don't hold a full banking licence. 3. Digital banks — licensed banks that operate mainly through apps and online channels. 4. Neobanks — app-first providers that often partner with a licensed bank, which holds the deposits, so the customer's money is protected by that bank's licence and safeguards, not the app's. 5. Fintechs — technology companies building financial products, often on top of banks and payment infrastructure."
      },
      {
        "heading": "Financial intermediaries and regulation",
        "content": "A financial intermediary sits between people who have money (savers) and people who need it (borrowers). Banks are the classic example: they take deposits and lend them out, managing the risk in between. Because they hold other people's money, financial institutions are regulated: if one fails or is misused, depositors can lose their savings and the damage can spread to other banks. Regulators set rules for capital, liquidity, customer protection, financial crime prevention and reporting. Institutional arrangements and regulators vary by country; this course uses global concepts with Jamaican and US examples."
      },
      {
        "heading": "The financial ecosystem",
        "content": "The course's ecosystem diagram connects the main participants. The central bank oversees commercial banks and payment infrastructure. Commercial banks connect to payment infrastructure, fintech companies and customers. Payment infrastructure connects to other financial institutions. Fintechs, banks and other institutions all serve individuals and businesses. When you design a product, ask: which of these participants does my product touch, and what does each one need from me?"
      },
      {
        "heading": "Practical: map a country's financial ecosystem",
        "content": "Choose a country, such as Jamaica or the US, and draw its financial ecosystem. Show the central bank, the major commercial banks, credit unions, payment systems, fintechs and customers. For each participant, write one line on its responsibility. Then mark which participants a simple 'send money to a friend' app would need to work with."
      }
    ]
  },
  {
    "slug": "how-banks-operate",
    "title": "How Banks Operate",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Engineers who understand how a bank makes money and manages risk design better systems for it. Use case 1: You're asked why a bank cares so much about failed loan repayments, and you can connect it to interest income and capital. Use case 2: You build a feature for the treasury team and understand what liquidity means to them. Use case 3: A bug shows a customer deposit as a bank asset, and you know it's actually a liability."
      },
      {
        "heading": "How banks earn money",
        "content": "A bank's main income is interest: it pays depositors a lower rate and charges borrowers a higher rate. The difference is its margin. Banks also earn non-interest income such as account fees, card fees and transfer charges. Depositors place deposits with the bank and receive interest. The bank lends to borrowers, who repay principal and interest. Banks can create deposits through lending, but they're constrained by capital, liquidity, funding, regulation and risk."
      },
      {
        "heading": "The profitability example",
        "content": "The course's simplified simulator uses these inputs: a $1,000,000 loan portfolio funded by an equal amount, a 10% lending rate, a 4% funding rate, $15,000 of annual fees and $35,000 of operating costs. 1. Interest income = portfolio × lending rate = $100,000. 2. Interest expense = funding × funding rate = $40,000. 3. Net interest income = $100,000 − $40,000 = $60,000. 4. Interest rate spread = 10% − 4% = 6 percentage points. 5. Simplified profit = net interest income + fees − operating costs = $60,000 + $15,000 − $35,000 = $40,000, before credit losses, tax and other expenses."
      },
      {
        "heading": "The bank balance sheet",
        "content": "A balance sheet has three parts, and assets always equal liabilities plus equity: 1. Assets — what the bank owns or is owed, such as loans to customers, cash and reserves at the central bank. 2. Liabilities — what the bank owes, including customer deposits. A deposit is money the bank must give back, so it's a liability for the bank. 3. Equity — the owners' stake, which absorbs losses: when loans go bad, equity shrinks first, before depositors lose anything. When a customer deposits cash, the bank's cash (an asset) and deposits (a liability) both increase. When the bank makes a loan, it records a loan (an asset) and usually credits the borrower's deposit account (a liability)."
      },
      {
        "heading": "Liquidity, capital and reserves",
        "content": "Liquidity is the bank's ability to meet cash demands, such as withdrawals, when they arrive. Capital is the equity cushion that absorbs losses; regulators require minimum levels so a bank can take losses without failing and leaving depositors unpaid. Banks hold reserves at the central bank, which they use to settle payments with other banks. Credit allocation is the bank deciding who gets loans and on what terms, balancing income against the risk of not being repaid."
      },
      {
        "heading": "Front, middle and back office",
        "content": "Banks split work by stage: 1. Front office — deals with customers and markets, such as relationship managers and traders. 2. Middle office — risk management, compliance and controls that check the front office, which is rewarded for winning business and could otherwise take on too much risk. 3. Back office — operations that process, settle, reconcile and record transactions. 4. Treasury — manages the bank's liquidity, funding, investments and foreign exchange."
      },
      {
        "heading": "Banking departments",
        "content": "The course's department table: 1. Retail banking — individual accounts and products. 2. Corporate banking — business financing and cash management. 3. Credit and lending — loan assessment, approval and monitoring. 4. Treasury — liquidity, funding, investments and FX. 5. Payment operations — processing and settlement. 6. Finance and accounting — records and reporting. 7. Risk management — financial risks. 8. Compliance — regulatory obligations and financial crime prevention. 9. Fraud operations — detection and investigations. 10. Reconciliation — matching records. 11. Customer service — account and transaction support. 12. Technology — systems and infrastructure. 13. Internal audit — independent assessment of controls."
      },
      {
        "heading": "Correspondent banking and core banking systems",
        "content": "Correspondent banking is when one bank holds an account with another, often in another country, so it can make and receive payments there. It's how many international payments reach banks with no direct relationship. The core banking system is the central software that holds customer accounts, balances and the ledger, and processes deposits, withdrawals and transfers. Most other bank systems connect to it, so if it's down, cards, transfers and balances can all stop working."
      },
      {
        "heading": "Practical: build a bank balance sheet",
        "content": "Create a simple balance sheet for a new bank with $100,000 of equity in cash. Then record: a customer deposit of $50,000, a withdrawal of $10,000, and a loan of $30,000 paid into the borrower's account. After each step, check that assets equal liabilities plus equity. Explain why the deposit increases both cash and liabilities."
      }
    ]
  },
  {
    "slug": "banking-products-and-customer-accounts",
    "title": "Banking Products and Customer Accounts",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Most banking software is about products and accounts: opening them, changing them and enforcing their rules. Use case 1: You design an account-opening flow and need to know which checks and states it goes through. Use case 2: A customer sees one balance on their statement and another in the app, and you can explain ledger versus available balance. Use case 3: Compliance asks you to freeze an account, and you understand what a freeze must block."
      },
      {
        "heading": "Deposit accounts",
        "content": "1. Savings account — holds money and usually earns interest, with limits on transactions in some products. 2. Current or checking account — the everyday account for payments, cards and transfers, usually with little or no interest. 3. Fixed deposit (term deposit) — money locked away for a fixed period at a fixed rate, with penalties for early withdrawal, because the bank plans its lending around keeping that money for the full term."
      },
      {
        "heading": "Loans and cards",
        "content": "1. Personal loan — an amount borrowed by an individual, repaid in instalments with interest. 2. Commercial loan — financing for a business. 3. Mortgage — a long-term loan secured on property. 4. Debit card — spends money directly from the customer's account. 5. Credit card — spends against a credit limit, repaid later. 6. Prepaid card — spends a balance loaded in advance. 7. Digital wallet — stores payment credentials or a balance in an app or phone."
      },
      {
        "heading": "The account lifecycle",
        "content": "Accounts move through a lifecycle: 1. Application and onboarding — collect customer details and identity documents. 2. Verification — identity, eligibility and compliance checks. 3. Opening — the account is created with its product, owner and permissions. 4. Active use — deposits, payments and transfers. 5. Restrictions — limits or blocks on certain actions. 6. Freeze — the account is stopped from moving money, for example during an investigation. 7. Closure — the balance is settled and the account is closed."
      },
      {
        "heading": "Ownership, permissions and restrictions",
        "content": "Ownership defines who the account belongs to: one person, joint owners or a business. Permissions define who can do what, such as view, pay or approve. Restrictions limit specific actions, such as daily withdrawal limits. A freeze is stronger: it stops money leaving the account until it's lifted. Software must enforce these rules on every transaction, not just in the user interface, because payments can also arrive through channels that never see the app's screens, such as an API, a branch or a batch file."
      },
      {
        "heading": "Interest, fees and balances",
        "content": "Interest is calculated on balances and either earned by the customer (deposits) or charged to them (loans and credit). Fees are charges for services, such as monthly maintenance or transfers. The ledger balance is the total of posted transactions. The available balance is what the customer can actually spend now: usually the ledger balance minus holds and pending debits. They differ whenever money is reserved but not yet posted. Approving spending against the ledger balance would let a customer spend money that's already reserved and go overdrawn."
      },
      {
        "heading": "Practical: design a digital account lifecycle",
        "content": "Design the customer and account lifecycle for a digital bank. Draw the states from application to closure, the checks between them, and who or what can move an account from one state to the next. List what each state allows: for example, a frozen account can receive interest but not send payments."
      }
    ]
  },
  {
    "slug": "introduction-to-financial-transactions",
    "title": "Introduction to Financial Transactions",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Every banking feature creates, changes or reports on transactions. You need a shared vocabulary for them before you can build or test anything. Use case 1: A tester asks whether a balance inquiry should create a ledger entry, and you know it's non-monetary. Use case 2: You design a payments API and choose the right identifiers and statuses. Use case 3: Support asks the difference between a refund and a reversal, and you can explain it."
      },
      {
        "heading": "Monetary and non-monetary transactions",
        "content": "A monetary transaction changes a balance, such as a deposit, withdrawal or payment. A non-monetary transaction doesn't move money, such as a balance inquiry, a change of address or a PIN change. From the account holder's view, a debit reduces their account balance and a credit increases it."
      },
      {
        "heading": "Ways to classify transactions",
        "content": "The course classifies transactions along several dimensions: 1. Financial impact — monetary or non-monetary. 2. Direction — debit or credit. 3. Institution — on-us (both accounts at the same bank) or off-us (different banks). 4. Geography — domestic or cross-border. 5. Initiation — push (the payer sends) or pull (the payee collects with authority). 6. Processing — real-time, near-real-time or batch. 7. Frequency — one-time, recurring or scheduled. 8. Channel — ATM, POS, mobile, web, branch or API. 9. Settlement — gross or net. 10. Currency — single or multi-currency. 11. Authorization — online, or offline where supported."
      },
      {
        "heading": "Common transaction types",
        "content": "1. Cash deposit — add physical cash to an account. 2. Cash withdrawal — remove funds via branch or ATM. 3. Internal transfer — move funds within one bank. 4. Interbank transfer — move funds between banks. 5. Wire transfer — electronic payment via a wire system. 6. ACH credit — the sender initiates the payment. 7. ACH debit — an authorized collection. 8. Card purchase — a debit, credit or prepaid payment. 9. Direct debit — an authorized account collection. 10. Standing order — a scheduled customer instruction. 11. Bill payment — pay a service provider."
      },
      {
        "heading": "More transaction types",
        "content": "1. Payroll — distribute compensation. 2. Loan disbursement — pay out approved loan funds. 3. Loan repayment — pay principal, interest or fees. 4. Foreign exchange — convert currencies. 5. Refund — return previously paid funds. 6. Reversal — offset a previous transaction. 7. Chargeback — a dispute-related return under card network rules. 8. Interest posting — apply earned or charged interest. 9. Fee assessment — apply a charge. 10. Balance inquiry — retrieve a balance without moving funds."
      },
      {
        "heading": "Refunds versus reversals",
        "content": "A refund returns money the merchant already received, usually as a new transaction linked to the original. A reversal offsets an earlier transaction, often because it was an error or didn't complete. The customer sees the difference: a refund appears as a separate credit, often days later, while a reversed card authorization usually just disappears from their pending list. Recurring payments repeat on a schedule, such as a monthly subscription. Scheduled payments run once at a set future date. Domestic transactions stay in one country; international ones cross borders and often currencies."
      },
      {
        "heading": "Identifiers, timestamps, references and statuses",
        "content": "Every transaction needs: 1. A unique identifier so it can be found and never processed twice. 2. Timestamps for when it was created, posted and settled. 3. References that link it to the customer's instruction, the original transaction or the payment network. 4. A status showing where it is in its lifecycle, such as pending, posted or failed."
      },
      {
        "heading": "Practical: classify 30 transactions",
        "content": "Take a list of 30 transactions and classify each one by type, channel, participants and financial impact. For example: 'Card purchase at a supermarket POS, customer and merchant at different banks, debit to the customer, off-us.' Note which ones are non-monetary and which ones create more than one ledger entry."
      }
    ]
  },
  {
    "slug": "transaction-processing-fundamentals",
    "title": "Transaction Processing Fundamentals",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A payment that looks instant to a customer passes through many steps behind the scenes. Bugs and failures happen between those steps. Use case 1: A card purchase is approved but the merchant hasn't been paid yet, and you know why. Use case 2: A transfer is stuck in 'pending', and you know which stages to check. Use case 3: You design a transaction service and decide where funds should be reserved."
      },
      {
        "heading": "The transaction lifecycle",
        "content": "Stages vary by payment rail and may run asynchronously or be combined, but the course's lifecycle is: 1. Initiation — submit the request. 2. Authentication — verify the initiating identity. 3. Validation — check account, currency, amount and format. 4. Risk and compliance — apply fraud, sanctions and limit controls. 5. Authorization — permit the transaction and reserve funds where applicable. 6. Routing — identify the destination or payment rail. 7. Execution and posting — process the instruction and record entries. 8. Clearing — exchange and calculate obligations. 9. Settlement — discharge the obligations. 10. Reconciliation — match records and investigate discrepancies. 11. Notification and reporting — communicate outcomes and retain records."
      },
      {
        "heading": "Authentication versus authorization",
        "content": "Authentication checks who is making the request, for example with a password, PIN or one-time code. Authorization decides whether this transaction is allowed, for example whether there are enough funds and the limit isn't exceeded. A customer can be fully authenticated and still have a transaction declined."
      },
      {
        "heading": "Limits, screening and holds",
        "content": "Before money moves, the system checks limits (per transaction, daily or by channel), runs fraud and compliance screening, and may place a hold. A hold reserves funds so the available balance drops even though nothing is posted yet. Holds are released when the transaction posts or when it's cancelled or expires."
      },
      {
        "heading": "Posting, clearing and settlement",
        "content": "Posting records the financial entries in the ledger. Clearing is the exchange of transaction details between institutions and the calculation of who owes whom. Settlement is the actual discharge of those obligations, when funds move between institutions. Authorization does not necessarily mean the merchant has received funds: settlement often happens later."
      },
      {
        "heading": "Completion, failure, decline and pending",
        "content": "A transaction ends in one of several outcomes: completed (all required stages are done), declined (authorization was refused), failed (processing couldn't finish), or pending (waiting for processing or confirmation). Customers and support staff need accurate statuses, so a pending payment must not be shown as failed (the customer may pay again and be charged twice) or completed (the recipient may hand over goods for money that never arrives)."
      },
      {
        "heading": "Example: a $100 card payment",
        "content": "The customer buys from a merchant. The merchant sends an authorization request to its acquirer, which routes it through the card network to the customer's issuing bank. The issuer approves, and the response travels back through the network and acquirer to the merchant, who gives the customer a receipt. Capture, clearing and settlement follow afterwards, so the merchant receives funds later."
      },
      {
        "heading": "Practical: trace two transactions",
        "content": "Trace a debit card purchase and a bank transfer from initiation to completion. For each stage, write which system does the work, what is checked, and what happens to the customer's ledger and available balances."
      }
    ]
  },
  {
    "slug": "banking-accounting-and-ledgers",
    "title": "Banking Accounting and Ledgers",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The ledger is the source of truth for money. If it doesn't balance, money has been lost or created somewhere, so customer balances or the bank's reports to regulators may be wrong. Use case 1: You implement a transfer and must post two entries that always balance. Use case 2: A reconciliation fails and you trace it to a reversal posted on one side only. Use case 3: A customer's available balance is lower than their ledger balance, and you explain the hold."
      },
      {
        "heading": "Double-entry bookkeeping",
        "content": "In double-entry bookkeeping every transaction is recorded in at least two accounts, and total debits always equal total credits. Because every amount has a matching opposite entry, a missing or mistyped line makes the totals disagree, so errors show up instead of hiding. For a bank, customer deposits are liabilities. A liability account increases with a credit and decreases with a debit. So when a customer deposits money, the bank debits cash (an asset increases) and credits the customer's deposit account (a liability increases)."
      },
      {
        "heading": "Chart of accounts and ledgers",
        "content": "1. Chart of accounts — the list of all accounts the bank uses, such as cash, loans, customer deposits, fee income and suspense. 2. General ledger — the bank-wide record of all accounts. 3. Subledgers — detailed ledgers, such as one per customer account, that roll up into the general ledger. 4. Journal entries — the individual debit and credit lines recorded for each transaction."
      },
      {
        "heading": "Pending and posted, value and posting dates",
        "content": "A pending transaction is known but not yet recorded in the ledger. A posted transaction has its entries recorded. The posting date is when the entry is recorded. The value date is when the money is considered to move for interest and balance purposes; the two can differ, and using the wrong one pays or charges the wrong amount of interest. Holds reduce the available balance without changing the ledger balance."
      },
      {
        "heading": "Example: an internal transfer",
        "content": "Customer A has $1,000 and customer B has $500. A transfers $200 to B. While the transfer is initiated and validated, both balances stay at $1,000 and $500. When it posts, A has $800 and B has $700, and it then completes. In the bank's ledger: debit customer A's deposit liability $200, credit customer B's deposit liability $200. The entries commit atomically, and total customer balances stay at $1,500. This example ignores fees and holds."
      },
      {
        "heading": "Trial balance and reconciliation",
        "content": "A trial balance lists every ledger account's balance and checks that total debits equal total credits. If they don't, an entry is missing or wrong. Reconciliation compares the ledger with other records, such as processor reports and bank statements, and investigates any differences."
      },
      {
        "heading": "Practical: double-entry practice",
        "content": "Record these with double-entry accounting: a $500 cash deposit, a $100 ATM withdrawal, a $200 internal transfer, a $5 monthly fee and a reversal of the fee. For each, write the debit and credit, then produce a trial balance and confirm debits equal credits."
      },
      {
        "heading": "Level 1 exit criteria",
        "content": "By the end of Level 1 you should be able to explain how banks operate, classify transactions, describe their lifecycles, and account for their financial impact with double-entry records."
      }
    ]
  },
  {
    "slug": "payment-systems-and-payment-rails",
    "title": "Payment Systems and Payment Rails",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Choosing the wrong payment rail makes a product slow, expensive or unable to do what customers need. Use case 1: A payroll product needs to pay 2,000 employees cheaply by Friday, and you pick a batch rail. Use case 2: A property purchase needs a large payment that settles with finality the same day, and you pick RTGS or a wire. Use case 3: A peer-to-peer app needs money to arrive in seconds, and you pick an instant payment system."
      },
      {
        "heading": "On-us and off-us",
        "content": "An on-us transaction moves money between two accounts at the same bank, so the bank can process it internally. An off-us transaction involves a different bank, so it must travel over a payment rail and be cleared and settled between institutions."
      },
      {
        "heading": "The main payment rails",
        "content": "A payment rail is the network and rules that move money between institutions: 1. ACH (automated clearing house) — batch processing of many lower-value payments, such as payroll and bill payments, usually settled net. 2. RTGS (real-time gross settlement) — high-value payments settled individually and immediately in central bank money, with finality. 3. Wires — electronic transfers, often high value or international, typically processed individually. 4. Instant payments — real-time systems where funds reach the recipient in seconds, around the clock where supported. 5. Card networks — route card authorizations, clearing and settlement between issuers and acquirers. 6. Mobile and digital wallets — apps that initiate payments over cards, bank transfers or their own balances."
      },
      {
        "heading": "Batch versus real-time, push versus pull",
        "content": "Batch processing collects many payments and processes them together at set times, which is efficient but slower. Real-time processing handles each payment as it arrives. A push payment is initiated by the payer, such as a bank transfer. A pull payment is initiated by the payee with the payer's authority, such as a direct debit or an ACH debit. A card purchase is also a pull: the merchant requests the money, using the authority you give by paying with your card."
      },
      {
        "heading": "Gross versus net settlement",
        "content": "Gross settlement settles each payment individually and in full. It's safer because each payment is final on its own, but it needs more liquidity, because the bank must have the full amount of every payment available when it's sent. Net settlement adds up what each bank owes the others over a period and settles only the difference. It needs less liquidity but settles later, so there's more risk in between: a bank could fail before settling, leaving the others unpaid for money they've already credited to their customers."
      },
      {
        "heading": "Cut-off times and business days",
        "content": "Many rails only process during set hours. A payment submitted after the cut-off time is processed the next business day. Weekends and public holidays are usually not business days. Products must show customers realistic delivery dates and handle payments that cross a cut-off or holiday: a customer told their rent arrives today when it really lands on Tuesday can miss the deadline and pay a late fee."
      },
      {
        "heading": "Practical: choose the right rail",
        "content": "Compare the rails on speed, cost, value limits, settlement type and availability. Then pick a rail for each scenario and justify it: monthly payroll, an urgent same-day property payment, splitting a dinner bill with a friend, a monthly gym membership, and paying an overseas supplier."
      }
    ]
  },
  {
    "slug": "card-payment-processing",
    "title": "Card Payment Processing",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Card payments involve more parties than most people realise, and each takes a fee and has its own rules. Use case 1: A merchant asks why a $100 sale didn't pay out $100, and you can explain interchange and fees. Use case 2: A customer disputes a purchase and you know how a chargeback flows. Use case 3: You build online checkout and need to support 3-D Secure and tokenization."
      },
      {
        "heading": "Card types and channels",
        "content": "Debit cards spend from a bank account, credit cards spend against a credit limit and prepaid cards spend a preloaded balance. Card-present payments happen in person at a terminal, often using the chip (EMV). Card-not-present payments happen online or by phone, where fraud risk is higher because nobody sees the card and stolen card details alone can be enough, so extra checks like 3-D Secure are used."
      },
      {
        "heading": "The participants",
        "content": "1. Cardholder — the customer paying. 2. Merchant — the business being paid. 3. Gateway — passes payment details securely from the merchant's checkout to the processor. 4. Processor — handles the technical processing of transactions. 5. Acquirer — the merchant's bank, which accepts card payments for the merchant. 6. Card network — such as Visa or Mastercard, routes messages and sets the rules between acquirers and issuers. 7. Issuer — the cardholder's bank, which approves or declines and bills the cardholder."
      },
      {
        "heading": "Authorization, capture, clearing and settlement",
        "content": "Authorization doesn't mean the merchant has the money; it arrives after clearing and settlement. The four stages are: 1. Authorization — the issuer checks the card, funds and risk, approves or declines, and places a hold. 2. Capture — the merchant confirms it wants the authorized amount. 3. Clearing — transaction details are exchanged through the network so each party knows what's owed. 4. Settlement — funds move from the issuer through the network to the acquirer, which pays the merchant."
      },
      {
        "heading": "Fees and interchange",
        "content": "Interchange is a fee paid by the acquirer to the issuer on each transaction, set by the card network; it pays the issuer for its costs and risks, such as fraud losses and the credit it extends. The merchant also pays fees to its acquirer and processor. Together these mean the merchant receives less than the full sale amount."
      },
      {
        "heading": "Security: tokenization, EMV and 3-D Secure",
        "content": "Tokenization replaces the real card number with a token that's useless if stolen, because it only works for that merchant or device. EMV chips create a unique code for each card-present payment, making cloned cards much harder to use. 3-D Secure adds an extra check with the issuer for online payments, such as a one-time code or an app approval. It proves the real cardholder is paying, and usually shifts fraud losses from the merchant to the issuer."
      },
      {
        "heading": "Refunds, disputes and chargebacks",
        "content": "A refund is initiated by the merchant to return money. A dispute is raised by the cardholder with their issuer. If the dispute is upheld, the issuer reverses the payment through the network as a chargeback, and the merchant can respond with evidence under the network's rules; a merchant that doesn't respond in time loses the money and usually pays a chargeback fee too."
      },
      {
        "heading": "Practical: simulate a card payment",
        "content": "Simulate a $100 card payment across all participants: cardholder, merchant, gateway, processor, acquirer, network and issuer. For each step, record the message sent, the response and the effect on the cardholder's available balance. Then add a refund and a chargeback and show how each flows back."
      }
    ]
  },
  {
    "slug": "bank-transfers-and-cross-border-payments",
    "title": "Bank Transfers and Cross-Border Payments",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "International payments are slow, costly and opaque for many customers, and fintechs often compete exactly here. Use case 1: A recipient in the US receives less than the sender in Jamaica sent, and you explain FX and intermediary fees. Use case 2: A payment is held for sanctions screening, and you understand why. Use case 3: You integrate with SWIFT messaging and know it doesn't move the money itself."
      },
      {
        "heading": "Domestic transfers",
        "content": "An intrabank transfer moves money between accounts at the same bank. An interbank transfer moves money between banks over a domestic rail, such as an EFT (electronic funds transfer) system, ACH or RTGS."
      },
      {
        "heading": "International wires and SWIFT",
        "content": "SWIFT is a global network that carries payment messages between banks. SWIFT provides messaging, not settlement: it tells banks what to pay, while the money moves through accounts the banks hold with each other. So a delivered SWIFT message doesn't mean the money has arrived. ISO 20022 is the modern standard for structured payment messages, with richer data than older formats: names, addresses and references sit in their own fields, so screening and matching can be automated reliably."
      },
      {
        "heading": "Correspondent banks, Nostro and Vostro",
        "content": "When the sending and receiving banks have no direct relationship, the payment goes through correspondent or intermediary banks. A Nostro account is 'our account with you': an account a bank holds at a foreign bank, usually in that country's currency. A Vostro account is 'your account with us': the same account seen from the foreign bank's side. The sending bank must keep enough money in its Nostro, or it can't pay out in that currency."
      },
      {
        "heading": "FX, spreads and fees",
        "content": "Foreign exchange (FX) converts the sender's currency into the recipient's. The exchange spread is the difference between the rate a bank buys and sells at, which is part of its income. Sending banks, intermediary banks and receiving banks may each charge fees, which is why the amount received can be less than expected."
      },
      {
        "heading": "Compliance, tracking and investigations",
        "content": "Cross-border payments are checked against sanctions lists and screened for financial crime before they're sent: paying a sanctioned person or country is illegal and can bring the bank heavy fines, so a possible match is held until it's checked. Payments can be tracked through the chain of banks, and when one goes missing or arrives short, banks open an investigation to find where it stopped."
      },
      {
        "heading": "Example: an international transfer",
        "content": "The sender instructs the originating bank. The originating bank sends a payment message over a financial messaging network to the beneficiary bank. Settlement happens through the relevant accounts, via correspondent banks where required. The beneficiary bank credits the recipient. Each bank performs its own validation, compliance checks and processing."
      },
      {
        "heading": "Practical: Jamaica to the US",
        "content": "Trace a payment from a bank in Jamaica to a bank in the US. Show the possible intermediary banks, the currency conversion from JMD to USD, where fees could be taken, the compliance checks, and how long each step might take."
      }
    ]
  },
  {
    "slug": "clearing-settlement-and-reconciliation",
    "title": "Clearing, Settlement and Reconciliation",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Money is only safe when every record agrees. Reconciliation is how banks prove that, and it's one of the most common fintech engineering jobs. Use case 1: Your ledger says a payment settled but the processor's report doesn't have it, and you investigate the gap. Use case 2: A batch arrives twice and you detect the duplicates before they're posted. Use case 3: Unexplained amounts sit in a suspense account, and you clear them."
      },
      {
        "heading": "Authorization, clearing and settlement",
        "content": "These are three different things: authorization approves the transaction and may reserve funds; clearing exchanges the details and works out obligations between institutions; settlement actually moves the money to discharge those obligations. A clearing house is an organisation that receives transactions from many banks, calculates what each owes and arranges settlement. Banks settle through settlement accounts, often at the central bank."
      },
      {
        "heading": "Settlement concepts",
        "content": "1. Gross settlement — each payment settled individually. 2. Net settlement — obligations offset and only the difference settled. 3. Finality — the point after which a settled payment can't be reversed by the system, so the receiver can safely treat the money as theirs; any later correction needs a new payment. 4. Settlement cycles — the schedule of settlement runs. 5. Intraday processing — settlement during the day. 6. End-of-day processing — batch jobs that close the day, post interest and fees and produce reports."
      },
      {
        "heading": "What reconciliation compares",
        "content": "Reconciliation matches records from different sources: the bank statement against the ledger, the processor's report against the ledger, and settlement reports against expected obligations. Each record should match on identifier, amount, date and status."
      },
      {
        "heading": "Suspense accounts",
        "content": "A suspense account temporarily holds amounts that can't yet be matched or allocated, so the books still balance while the item is investigated. Items in suspense must be resolved and cleared, not left there: the money belongs to someone who is still missing it, and old items can hide errors or fraud."
      },
      {
        "heading": "Common discrepancies",
        "content": "1. Missing transactions — in one record but not the other. 2. Duplicate transactions — recorded twice. 3. Unmatched transactions — present in both but with different amounts, dates or references. 4. Timing differences — correct records that fall on different days because of cut-offs."
      },
      {
        "heading": "Exception resolution",
        "content": "Each discrepancy becomes an exception: identify it, investigate the source records, find the cause, correct the right record with new correcting entries (never by editing or deleting, so the audit trail stays complete), and document the resolution."
      },
      {
        "heading": "Practical: reconcile three reports",
        "content": "Reconcile a simulated ledger, a processor report and a settlement report. Find missing, duplicate and mismatched items, decide which record is wrong in each case, and write the correcting entries."
      }
    ]
  },
  {
    "slug": "transaction-exceptions-and-dispute-management",
    "title": "Transaction Exceptions and Dispute Management",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Most customer complaints in banking are about transactions that went wrong. Handling them correctly protects both the customer and the bank. Use case 1: A customer was debited but the recipient never got the money, and you investigate where it stopped. Use case 2: An API timed out after debiting an account, and you check the real status before retrying. Use case 3: A customer disputes a card charge, and you gather the evidence for a chargeback."
      },
      {
        "heading": "Failed, declined, pending and stuck",
        "content": "1. Declined — authorization refused, such as for insufficient funds. 2. Rejected or failed — the request was invalid or processing couldn't finish, such as invalid account details. 3. Pending — waiting for processing or confirmation. 4. Stuck — pending far longer than expected, which needs investigation."
      },
      {
        "heading": "Technical failures",
        "content": "After a timeout, check the transaction's actual status before trying again, or you risk a duplicate. The common technical failures are: 1. Network timeouts — the caller doesn't know whether the other side processed the request. 2. Duplicate transactions — the same instruction processed twice, often after a retry. 3. Partial failures — one step succeeded and another didn't, such as a debit without the matching credit."
      },
      {
        "heading": "Refunds, reversals and compensating transactions",
        "content": "Financial records are never edited or deleted to fix mistakes; they're corrected with new entries so the audit trail stays complete. The three ways to correct a transaction are: 1. Refund — return funds, fully or partially, as a new linked transaction. 2. Reversal — offset an earlier transaction. 3. Compensating transaction — a new transaction that undoes the effect of an earlier one, used when the original can't simply be deleted."
      },
      {
        "heading": "Disputes and chargebacks",
        "content": "A dispute is a customer challenging a transaction. For cards, an upheld dispute leads to a chargeback under network rules. Both sides provide evidence, such as receipts, delivery proof or communications, within set time limits; missing one usually loses the case, whoever was right."
      },
      {
        "heading": "Exception queues and manual intervention",
        "content": "Transactions the system can't resolve automatically go into exception queues for operations staff. Each item needs enough context to investigate, a clear owner so it doesn't sit unresolved while a customer's money is missing, and an audit trail of what was done. Customers should be kept informed with accurate, honest status updates, because a wrong 'failed' message can make them pay twice, and silence turns a delay into a complaint."
      },
      {
        "heading": "Practical: the missing transfer",
        "content": "A customer's account was debited for a transfer, but the recipient says the money never arrived. Investigate: check the transaction status, the ledger entries, the payment rail records and settlement, and decide whether to wait, trace, reverse or refund. Write the customer update."
      }
    ]
  },
  {
    "slug": "financial-risk-fraud-and-regulatory-compliance",
    "title": "Financial Risk, Fraud and Regulatory Compliance",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Banks must manage risk and obey financial crime laws, and software is how most of these controls are applied. Use case 1: An unusually large cash deposit triggers a compliance review, and you built the rule that flagged it. Use case 2: A new customer must pass KYC before their account opens. Use case 3: You handle card data and need to meet PCI DSS."
      },
      {
        "heading": "Types of financial risk",
        "content": "1. Credit risk — borrowers don't repay. 2. Market risk — losses from changes in interest rates, exchange rates or prices. 3. Liquidity risk — not having enough cash to meet obligations. 4. Operational risk — losses from failed processes, systems, people or external events. 5. Settlement risk — one party pays but doesn't receive what it's owed."
      },
      {
        "heading": "Fraud typologies",
        "content": "Common fraud types include card fraud, account takeover (someone gains control of a real customer's account), identity fraud (opening accounts with stolen or fake identities), authorized push payment scams (customers tricked into sending money) and internal fraud by staff. Detection looks for patterns that differ from a customer's normal behaviour."
      },
      {
        "heading": "Know your customer and anti-money laundering",
        "content": "1. KYC (know your customer) — verify who an individual customer is, so criminals can't open accounts under false or stolen names. 2. KYB (know your business) — verify a business and its owners. 3. Due diligence — assess the risk a customer poses; enhanced due diligence applies to higher-risk customers. 4. AML (anti-money laundering) — detect and prevent disguising the source of illegal money. 5. CTF (counter-terrorist financing) — prevent funds reaching terrorism. 6. PEPs (politically exposed persons) — public officials and their associates, who need extra scrutiny because their position makes them more exposed to bribery and corruption. 7. Sanctions screening — checking customers and payments against government sanctions lists; dealing with a listed party is illegal and can bring heavy fines."
      },
      {
        "heading": "Monitoring and reporting",
        "content": "Transaction monitoring rules flag unusual activity, such as large or rapid transfers. When activity looks suspicious, the bank files a suspicious activity report with the relevant authority. Banks must also produce regular regulatory reports; regulators use them to check the bank is safe, and late or wrong reports can bring fines."
      },
      {
        "heading": "Data protection and audit",
        "content": "PCI DSS is the security standard for anyone handling card data; breaking it can mean fines and losing the ability to accept cards. Data privacy laws govern how customer information is collected, used and kept. Audit trails record who did what and when, so actions can be reviewed and proven."
      },
      {
        "heading": "Practical: review synthetic transactions",
        "content": "Review a set of synthetic transactions and identify patterns that need investigation: structuring (many deposits just under a reporting threshold), sudden large international transfers, rapid in-and-out movements and activity inconsistent with the customer's profile."
      },
      {
        "heading": "Level 2 exit criteria",
        "content": "By the end of Level 2 you should be able to trace payment flows, investigate failures, reconcile records, and identify risk and compliance requirements."
      }
    ]
  },
  {
    "slug": "core-banking-systems-and-financial-architecture",
    "title": "Core Banking Systems and Financial Architecture",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Many fintech engineering jobs are about connecting new products to existing banking systems or modernising them. Use case 1: You integrate a mobile app with a bank's core system through its API layer. Use case 2: A nightly batch job on a mainframe delays balance updates, and you understand why. Use case 3: You design a digital bank and decide which systems it needs."
      },
      {
        "heading": "Core banking components",
        "content": "A bank's technology is made of several connected systems: 1. Customer information system — the master record of customers and their details. 2. Account management — products, accounts, limits and statuses. 3. Ledger engine — records every financial entry and keeps balances. 4. Payment hub — receives, validates and routes payments to the right rail. 5. Switch — routes card and ATM transactions to and from networks."
      },
      {
        "heading": "Supporting systems",
        "content": "1. Card management — issues cards and handles authorizations. 2. Loan system — originates and services loans. 3. Treasury system — manages liquidity, funding and FX. 4. Fraud system — scores and blocks suspicious activity. 5. Regulatory reporting — produces reports for regulators."
      },
      {
        "heading": "Legacy infrastructure",
        "content": "Many banks still run core systems on mainframes, with important processing done in overnight batch jobs. These systems are reliable but slow to change, because their code is old, few people know it well and a mistake can stop every account at once, so new products are often built around them rather than replacing them in one go."
      },
      {
        "heading": "Modern architecture",
        "content": "1. API banking — the bank exposes its capabilities through APIs. 2. BaaS (banking as a service) — a licensed bank lets other companies offer banking products on its infrastructure. 3. Open banking — customers can securely share their bank data with, or let third parties initiate payments from, their accounts. 4. Event-driven architecture — systems publish events, such as 'payment posted', that other systems react to, so a slow reporting system doesn't hold up the payment itself."
      },
      {
        "heading": "Practical: design a digital bank",
        "content": "Design the architecture for an integrated digital bank. Show the mobile and web apps, an API gateway, customer and account services, a transaction engine, a double-entry ledger, a payment hub connected to rails, fraud and compliance services, reconciliation and reporting. Mark which interactions are synchronous calls and which are events."
      }
    ]
  },
  {
    "slug": "advanced-transaction-processing-and-reliability",
    "title": "Advanced Transaction Processing and Reliability",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "In financial systems a bug can move money twice or lose it. Reliability techniques are what stop that. Use case 1: A customer double-taps 'pay' and is only charged once because of an idempotency key. Use case 2: Two withdrawals arrive at the same moment and the balance never goes negative. Use case 3: A transfer fails halfway, and a compensating transaction puts everything right."
      },
      {
        "heading": "ACID transactions",
        "content": "Database transactions should be ACID: 1. Atomic — all of the transaction happens or none of it does. 2. Consistent — it moves the data from one valid state to another. 3. Isolated — concurrent transactions don't see each other's partial work. 4. Durable — once committed, it survives crashes."
      },
      {
        "heading": "Concurrency and race conditions",
        "content": "A race condition happens when two operations read and update the same data at the same time and the result depends on timing. For example, two $80 withdrawals both read a $100 balance and both succeed, leaving the account at −$60. Isolation levels, row locks and optimistic concurrency checks prevent this, so the second withdrawal sees the updated balance or is rejected."
      },
      {
        "heading": "Double spending and idempotency",
        "content": "Double spending is the same money being spent twice. Idempotency prevents duplicate effects: the client sends a unique idempotency key with each request, and the server remembers which keys it has processed, so a retried request returns the original result instead of debiting again."
      },
      {
        "heading": "State machines",
        "content": "A transaction moves through defined states, and only certain transitions are allowed. The course's illustrative flow: initiated, then validating; validating leads to rejected, authorized or declined; authorized leads to processing; processing can go to pending (and back), failed or posted; posted leads to completed. Settlement may be tracked separately, and refunds and reversals may be separate linked transactions. Enforcing allowed transitions prevents impossible states, such as a declined payment being posted."
      },
      {
        "heading": "Transaction statuses",
        "content": "1. Initiated — request received. 2. Validating — eligibility and details checked. 3. Authorized — permission granted. 4. Declined — authorization denied. 5. Rejected — validation failed. 6. Pending — awaiting processing or confirmation. 7. Processing — execution under way. 8. Posted — financial entries recorded. 9. Settled — obligations discharged. 10. Completed — defined requirements satisfied. 11. Failed — processing couldn't complete. 12. Reversed — financial effect offset. 13. Refunded — funds returned. 14. Disputed — transaction challenged. 15. Expired — validity period exceeded."
      },
      {
        "heading": "Distributed transactions and sagas",
        "content": "When a payment spans several services, one database transaction can't cover them all. A saga breaks the work into steps, each with a compensating step that undoes it if a later step fails. The transactional outbox pattern writes a business change and the event announcing it in the same database transaction, then publishes the event from the outbox, so events are never lost or sent for changes that didn't happen."
      },
      {
        "heading": "Retries, timeouts and ordering",
        "content": "Retries must be safe, so they rely on idempotency. Timeouts must be followed by a status check before deciding what happened. Some operations must be processed in order, such as a debit before its reversal. Many systems are eventually consistent: different services agree after a short delay rather than instantly, so a balance read just after a payment can briefly be out of date."
      },
      {
        "heading": "Precision, rounding and currencies",
        "content": "Never store money in floating-point numbers, because they can't represent many decimal values exactly: in JavaScript `0.1 + 0.2` is `0.30000000000000004`, so totals drift by fractions of a cent and ledgers stop balancing. Use integer minor units (cents) or decimal types such as Python's Decimal or Java's BigDecimal. Define rounding rules explicitly, because different rules give different cents at the halfway point, and always store the currency with the amount, because different currencies have different decimal places: `1234` minor units is US$12.34 but ¥1,234."
      },
      {
        "heading": "Practical: a safe transfer service",
        "content": "Implement a service that prevents duplicate debits with idempotency keys, handles concurrent transfers without letting balances go negative, and recovers from a failure between the debit and the credit by completing or compensating the transfer."
      }
    ]
  },
  {
    "slug": "financial-messaging-and-systems-integration",
    "title": "Financial Messaging and Systems Integration",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Banks and payment networks talk to each other in standard message formats. Integrations fail when messages are malformed, mapped wrongly or lost. Use case 1: You map an ISO 8583 card authorization into your internal format. Use case 2: A webhook from a payment provider arrives twice, and your handler processes it once. Use case 3: You trace a payment across three systems using one correlation ID."
      },
      {
        "heading": "Message standards",
        "content": "1. ISO 8583 — the long-standing standard for card transaction messages, such as authorizations and reversals. 2. ISO 20022 — a modern, data-rich XML-based standard for payments and other financial messages. 3. SWIFT MT — SWIFT's older message types for international payments. 4. SWIFT MX — SWIFT's ISO 20022-based messages. For cross-border payments they replaced MT when the MT/MX overlap period ended in November 2025, though older systems and some other message types still use MT."
      },
      {
        "heading": "Contracts, validation and mapping",
        "content": "Every message or API call follows a contract that defines its fields, formats and rules. Incoming messages must be validated against that contract before processing, so a malformed message is rejected with a clear error instead of posting a wrong amount or crashing a later step. Transformation and mapping convert one format into another, such as from an ISO 20022 message into your internal payment model, without losing or misreading data."
      },
      {
        "heading": "Asynchronous integration",
        "content": "Many payment providers respond later rather than immediately. Webhooks and asynchronous callbacks notify your system when something happens, such as a payment settling. Handlers must be idempotent because the same notification can arrive more than once, and they should verify that the notification really came from the provider; otherwise an attacker could send a fake 'paid' message and get goods for free."
      },
      {
        "heading": "Correlation and traceability",
        "content": "A correlation ID links every message and log entry for one payment across systems, so you can follow it end to end. Errors must be handled explicitly and recorded with enough detail to investigate."
      },
      {
        "heading": "Secure communication",
        "content": "Gateway and partner connections use encrypted channels, authenticated with keys or certificates. Payloads may be signed so the receiver can check they weren't altered."
      },
      {
        "heading": "Practical: route financial messages",
        "content": "Build a small pipeline that validates simulated financial messages, rejects invalid ones with clear errors, transforms valid ones into an internal format, and routes them to the right destination, logging a correlation ID throughout."
      }
    ]
  },
  {
    "slug": "financial-system-security-and-fraud-detection",
    "title": "Financial System Security and Fraud Detection",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Financial systems are prime targets for attackers and insiders. Strong controls and fraud detection protect customers and the bank. Use case 1: An employee tries to approve their own high-value payment, and maker-checker stops it. Use case 2: A legitimate purchase is flagged as fraud, and you tune the rules to reduce false positives. Use case 3: You design an audit log that can't be quietly edited."
      },
      {
        "heading": "Identity and access",
        "content": "1. Encryption — protects data in transit and at rest. 2. Authentication — proves who a user or system is. 3. Authorization — decides what they may do. 4. MFA (multi-factor authentication) — requires two or more kinds of proof. 5. Role-based access — permissions are granted by role, not person by person."
      },
      {
        "heading": "Segregation of duties and maker-checker",
        "content": "Segregation of duties means no one person controls a whole sensitive process. Maker-checker approval requires one person to create a transaction and a different person to approve it, which catches errors and makes fraud harder."
      },
      {
        "heading": "Keys, HSMs and tokenization",
        "content": "An HSM (hardware security module) is tamper-resistant hardware that stores and uses cryptographic keys, such as those for PINs and card data. Key management covers creating, rotating and retiring keys safely. Tokenization replaces sensitive data, such as card numbers, with tokens, so a breach exposes nothing an attacker can use."
      },
      {
        "heading": "Fraud detection",
        "content": "1. Rule-based detection — explicit rules, such as 'flag transfers over a limit to a new payee'. 2. Machine-learning detection — models score transactions on patterns learned from history. 3. Real-time risk scoring — a score is calculated during the transaction so risky ones can be blocked or challenged. 4. False positives — legitimate transactions wrongly flagged, which block genuine customers and can drive them away. 5. False negatives — fraud that isn't caught, which costs money."
      },
      {
        "heading": "Audit and API security",
        "content": "Financial APIs need strong authentication, authorization on every request, input validation and rate limiting. Tamper-evident audit records, such as append-only logs with hash chaining, make it possible to detect if a record was changed."
      },
      {
        "heading": "Practical: an auditable fraud workflow",
        "content": "Design a fraud detection and approval workflow: rules and scores that flag transactions, a queue for analysts, maker-checker approval for releasing held payments, and an audit trail recording every decision and who made it."
      }
    ]
  },
  {
    "slug": "financial-system-testing-and-production-readiness",
    "title": "Financial System Testing and Production Readiness",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Financial software must be proven correct before release, because mistakes move real money. Use case 1: A test catches a rounding bug that would have shorted customers a cent per transaction. Use case 2: A concurrency test proves two simultaneous withdrawals can't overdraw an account. Use case 3: An end-of-day check confirms the ledger balances before reports go out."
      },
      {
        "heading": "Functional testing",
        "content": "1. Positive tests — valid inputs produce the right result. 2. Negative tests — invalid inputs are rejected safely. 3. Boundary tests — values at the edges, such as exactly the daily limit, where off-by-one mistakes like `<` instead of `<=` hide. 4. Ledger integrity tests — every transaction keeps debits equal to credits. 5. Payment integration tests — the system works correctly with payment rails and providers."
      },
      {
        "heading": "Failure and recovery testing",
        "content": "Test duplicate requests, concurrent transactions, reconciliation mismatches, partial failures and recovery after a crash. Each test should prove that money is neither lost nor created and that statuses end up correct."
      },
      {
        "heading": "Non-functional testing",
        "content": "1. Performance and load testing — the system meets its targets at expected and peak volumes. 2. Security testing — vulnerabilities are found and fixed. 3. Compliance testing — controls required by regulation work as intended. 4. Banking UAT — business users confirm the system meets their requirements."
      },
      {
        "heading": "Production readiness",
        "content": "Before release, confirm end-of-day validation, disaster recovery and business continuity plans, observability (logs, metrics, traces and alerts) and release controls such as approvals and rollback plans, so a bad release or an outage can be fixed in minutes instead of leaving payments down."
      },
      {
        "heading": "Practical: a financial test suite",
        "content": "Develop and run a comprehensive financial transaction test suite covering positive, negative and boundary cases, ledger integrity, duplicates, concurrency, reconciliation and recovery. Report what passed, what failed and the risk of each failure."
      }
    ]
  },
  {
    "slug": "emerging-fintech-technologies-and-financial-innovation",
    "title": "Emerging Fintech Technologies and Financial Innovation",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Banking is changing quickly, and engineers need to judge new technologies on their business value and risks, not hype. Use case 1: Your company considers embedding payments in its app, and you explain the infrastructure and regulation involved. Use case 2: A team proposes AI document processing for loan applications, and you raise the review and fairness controls it needs. Use case 3: Someone asks how a stablecoin differs from a CBDC."
      },
      {
        "heading": "Open and embedded finance",
        "content": "1. Open finance — customers share financial data and permissions across providers. 2. Embedded finance — financial products built into non-financial apps, such as checkout loans. 3. Wallets and super apps — single apps that combine payments, banking and other services. 4. BaaS — licensed banks providing the regulated parts behind these products. 5. Real-time payments — instant rails that make new products possible."
      },
      {
        "heading": "AI in banking",
        "content": "1. Intelligent document processing — extracting data from documents such as statements and IDs. 2. AI fraud detection — models that spot unusual patterns. 3. RegTech — technology that automates regulatory compliance, such as monitoring and reporting. 4. Responsible AI — explainability, fairness, human review and accountability for automated decisions, because a biased or unexplainable model can unfairly refuse customers and break lending laws."
      },
      {
        "heading": "Blockchain and digital assets",
        "content": "1. Blockchain and distributed ledgers — shared records maintained by many parties. 2. Stablecoins — digital tokens designed to hold a steady value, often against a currency. 3. Tokenized assets — traditional assets represented as digital tokens. 4. CBDCs (central bank digital currencies) — digital money issued by a central bank."
      },
      {
        "heading": "Inclusion and challenges",
        "content": "Fintech can extend financial services to people the traditional system has underserved. New technologies also bring regulatory and operational challenges, such as consumer protection, data privacy and operational resilience."
      },
      {
        "heading": "Practical: evaluate a fintech product",
        "content": "Choose a fintech product and evaluate its business model, the infrastructure it depends on, its main risks and its regulatory considerations."
      },
      {
        "heading": "Capstone: a simulated digital banking platform",
        "content": "Build a simulated digital banking platform using synthetic customer data and simulated funds only. Its parts: a digital banking app, an API gateway, a customer and account service, a transaction engine, fraud and compliance services, a payment rail simulator, a double-entry ledger, a reconciliation service, and audit, reporting, monitoring and security. Deliverables cover five areas: 1. Banking domain — business model, onboarding, account lifecycle, product rules, role and permission matrix. 2. Transaction processing — deposits, withdrawals, internal and simulated external transfers, validation and limits, state management, duplicate prevention, refunds and reversals. 3. Accounting and reconciliation — double-entry ledger, available and ledger balances, history, reconciliation engine, exception workflow, end-of-day report. 4. Risk and compliance — simulated KYC, monitoring rules, fraud workflow, maker-checker, audit trail. 5. Engineering and delivery — architecture diagrams, API docs, integration and financial integrity tests, UAT evidence, technical documentation and an operational runbook."
      },
      {
        "heading": "Assessment and competency",
        "content": "Weights: banking domain knowledge 15%, transaction processing 20%, accounting and reconciliation 15%, payment infrastructure 10%, risk, security and compliance 10%, practical engineering 10%, capstone and independent delivery 20%. The target is Level 3, Independent: analyses workflows, identifies risks and implements solutions. The mandatory competency gates are: 1. Explain commercial bank operations. 2. Trace transactions from initiation to settlement. 3. Distinguish authorization, posting, clearing and settlement. 4. Maintain balanced double-entry records. 5. Investigate failed, duplicate and inconsistent transactions. 6. Identify financial risks and compliance controls. 7. Translate business requirements into technical requirements. 8. Demonstrate financial integrity protections."
      },
      {
        "heading": "Recommended resources",
        "content": "Useful free sources for further reading: the Bank of England explainers and Federal Reserve Education for banking basics; the IMF, World Bank, BIS and its payments committee (CPMI) for financial systems; ISO 20022, SWIFT and Nacha for messaging and payments; PCI SSC for payment security; FATF for financial crime; Open Banking UK; the Bank of Jamaica and Jamaica's Financial Services Commission for local rules; OWASP for application security; and TigerBeetle's documentation for ledger engineering."
      }
    ]
  }
];
