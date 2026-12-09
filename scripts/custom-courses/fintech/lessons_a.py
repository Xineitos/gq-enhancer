# Fintech: Banking & Transaction Processing — lessons, Level 1 (Beginner).
# Written from Fintech_Domain_Knowledge_Curriculum.md (a master curriculum: topic outlines are
# expanded here into plain explanations). Generate together with lessons_b.py and lessons_c.py.
from coursekit import lesson

lesson("introduction-to-banking-and-financial-services", "Introduction to Banking and Financial Services",
("Why should you know this?",
 "Every fintech feature you build sits inside a system of banks, regulators and payment networks. If you don't know who does what, you'll build software that breaks the rules it must respect. "
 "Use case 1: You're adding bank transfers to an app and need to know which institution actually holds the customer's money. "
 "Use case 2: A product manager asks whether a neobank can do everything a commercial bank does, and you can explain the difference. "
 "Use case 3: You map a country's financial ecosystem before designing a payments product, so you know which parties you must integrate with. "
 "This course assumes no financial knowledge and starts here."),
("Money and its functions",
 "Banking grew up to keep money safe, move it between people and lend it to those who need it. Modern financial services add digital channels, cards, instant payments and software-driven products on top of the same three jobs money does: "
 "1. Medium of exchange — people accept it in return for goods and services. 2. Unit of account — prices, debts and balances are measured in it. 3. Store of value — it holds value over time so you can spend it later."),
("Types of banks",
 "Banks are not all the same: "
 "1. Commercial bank — takes deposits from individuals and businesses, makes loans and provides payment services. "
 "2. Central bank — the country's monetary authority; it issues currency, sets monetary policy, holds reserves for commercial banks and usually oversees payment systems. "
 "3. Investment bank — helps companies and governments raise capital, advises on deals and trades securities. "
 "4. Retail banking — the part of a bank serving individuals with accounts, cards and personal loans. "
 "5. Corporate banking — the part serving businesses with financing and cash management."),
("Other financial institutions",
 "Many organisations provide financial services without being traditional banks: "
 "1. Credit unions — member-owned cooperatives that take deposits and lend to their members. "
 "2. Non-bank financial institutions — firms such as lenders, insurers and money transfer companies that offer some financial services but don't hold a full banking licence. "
 "3. Digital banks — licensed banks that operate mainly through apps and online channels. "
 "4. Neobanks — app-first providers that often partner with a licensed bank, which holds the deposits. "
 "5. Fintechs — technology companies building financial products, often on top of banks and payment infrastructure."),
("Financial intermediaries and regulation",
 "A financial intermediary sits between people who have money (savers) and people who need it (borrowers). Banks are the classic example: they take deposits and lend them out, managing the risk in between. "
 "Because they hold other people's money, financial institutions are regulated. Regulators set rules for capital, liquidity, customer protection, financial crime prevention and reporting. Institutional arrangements and regulators vary by country; this course uses global concepts with Jamaican and US examples."),
("The financial ecosystem",
 "The course's ecosystem diagram connects the main participants. The central bank oversees commercial banks and payment infrastructure. Commercial banks connect to payment infrastructure, fintech companies and customers. Payment infrastructure connects to other financial institutions. Fintechs, banks and other institutions all serve individuals and businesses. "
 "When you design a product, ask: which of these participants does my product touch, and what does each one need from me?"),
("Practical: map a country's financial ecosystem",
 "Choose a country, such as Jamaica or the US, and draw its financial ecosystem. Show the central bank, the major commercial banks, credit unions, payment systems, fintechs and customers. "
 "For each participant, write one line on its responsibility. Then mark which participants a simple 'send money to a friend' app would need to work with."),
)

lesson("how-banks-operate", "How Banks Operate",
("Why should you know this?",
 "Engineers who understand how a bank makes money and manages risk design better systems for it. "
 "Use case 1: You're asked why a bank cares so much about failed loan repayments, and you can connect it to interest income and capital. "
 "Use case 2: You build a feature for the treasury team and understand what liquidity means to them. "
 "Use case 3: A bug shows a customer deposit as a bank asset, and you know it's actually a liability."),
("How banks earn money",
 "A bank's main income is interest: it pays depositors a lower rate and charges borrowers a higher rate. The difference is its margin. Banks also earn non-interest income such as account fees, card fees and transfer charges. "
 "Depositors place deposits with the bank and receive interest. The bank lends to borrowers, who repay principal and interest. Banks can create deposits through lending, but they're constrained by capital, liquidity, funding, regulation and risk."),
("The profitability example",
 "The course's simplified simulator uses these inputs: a $1,000,000 loan portfolio funded by an equal amount, a 10% lending rate, a 4% funding rate, $15,000 of annual fees and $35,000 of operating costs. "
 "1. Interest income = portfolio × lending rate = $100,000. 2. Interest expense = funding × funding rate = $40,000. 3. Net interest income = $100,000 − $40,000 = $60,000. 4. Interest rate spread = 10% − 4% = 6 percentage points. 5. Simplified profit = net interest income + fees − operating costs = $60,000 + $15,000 − $35,000 = $40,000, before credit losses, tax and other expenses."),
("The bank balance sheet",
 "A balance sheet has three parts, and assets always equal liabilities plus equity: "
 "1. Assets — what the bank owns or is owed, such as loans to customers, cash and reserves at the central bank. "
 "2. Liabilities — what the bank owes, including customer deposits. A deposit is money the bank must give back, so it's a liability for the bank. "
 "3. Equity — the owners' stake, which absorbs losses. "
 "When a customer deposits cash, the bank's cash (an asset) and deposits (a liability) both increase. When the bank makes a loan, it records a loan (an asset) and usually credits the borrower's deposit account (a liability)."),
("Liquidity, capital and reserves",
 "Liquidity is the bank's ability to meet cash demands, such as withdrawals, when they arrive. Capital is the equity cushion that absorbs losses; regulators require minimum levels. Banks hold reserves at the central bank, which they use to settle payments with other banks. "
 "Credit allocation is the bank deciding who gets loans and on what terms, balancing income against the risk of not being repaid."),
("Front, middle and back office",
 "Banks split work by stage: "
 "1. Front office — deals with customers and markets, such as relationship managers and traders. "
 "2. Middle office — risk management, compliance and controls that check the front office. "
 "3. Back office — operations that process, settle, reconcile and record transactions. "
 "4. Treasury — manages the bank's liquidity, funding, investments and foreign exchange."),
("Banking departments",
 "The course's department table: "
 "1. Retail banking — individual accounts and products. 2. Corporate banking — business financing and cash management. 3. Credit and lending — loan assessment, approval and monitoring. 4. Treasury — liquidity, funding, investments and FX. 5. Payment operations — processing and settlement. 6. Finance and accounting — records and reporting. 7. Risk management — financial risks. 8. Compliance — regulatory obligations and financial crime prevention. 9. Fraud operations — detection and investigations. 10. Reconciliation — matching records. 11. Customer service — account and transaction support. 12. Technology — systems and infrastructure. 13. Internal audit — independent assessment of controls."),
("Correspondent banking and core banking systems",
 "Correspondent banking is when one bank holds an account with another, often in another country, so it can make and receive payments there. It's how many international payments reach banks with no direct relationship. "
 "The core banking system is the central software that holds customer accounts, balances and the ledger, and processes deposits, withdrawals and transfers. Most other bank systems connect to it."),
("Practical: build a bank balance sheet",
 "Create a simple balance sheet for a new bank with $100,000 of equity in cash. Then record: a customer deposit of $50,000, a withdrawal of $10,000, and a loan of $30,000 paid into the borrower's account. "
 "After each step, check that assets equal liabilities plus equity. Explain why the deposit increases both cash and liabilities."),
)

lesson("banking-products-and-customer-accounts", "Banking Products and Customer Accounts",
("Why should you know this?",
 "Most banking software is about products and accounts: opening them, changing them and enforcing their rules. "
 "Use case 1: You design an account-opening flow and need to know which checks and states it goes through. "
 "Use case 2: A customer sees one balance on their statement and another in the app, and you can explain ledger versus available balance. "
 "Use case 3: Compliance asks you to freeze an account, and you understand what a freeze must block."),
("Deposit accounts",
 "1. Savings account — holds money and usually earns interest, with limits on transactions in some products. "
 "2. Current or checking account — the everyday account for payments, cards and transfers, usually with little or no interest. "
 "3. Fixed deposit (term deposit) — money locked away for a fixed period at a fixed rate, with penalties for early withdrawal."),
("Loans and cards",
 "1. Personal loan — an amount borrowed by an individual, repaid in instalments with interest. "
 "2. Commercial loan — financing for a business. "
 "3. Mortgage — a long-term loan secured on property. "
 "4. Debit card — spends money directly from the customer's account. "
 "5. Credit card — spends against a credit limit, repaid later. "
 "6. Prepaid card — spends a balance loaded in advance. "
 "7. Digital wallet — stores payment credentials or a balance in an app or phone."),
("The account lifecycle",
 "Accounts move through a lifecycle: "
 "1. Application and onboarding — collect customer details and identity documents. 2. Verification — identity, eligibility and compliance checks. 3. Opening — the account is created with its product, owner and permissions. 4. Active use — deposits, payments and transfers. 5. Restrictions — limits or blocks on certain actions. 6. Freeze — the account is stopped from moving money, for example during an investigation. 7. Closure — the balance is settled and the account is closed."),
("Ownership, permissions and restrictions",
 "Ownership defines who the account belongs to: one person, joint owners or a business. Permissions define who can do what, such as view, pay or approve. "
 "Restrictions limit specific actions, such as daily withdrawal limits. A freeze is stronger: it stops money leaving the account until it's lifted. Software must enforce these rules on every transaction, not just in the user interface."),
("Interest, fees and balances",
 "Interest is calculated on balances and either earned by the customer (deposits) or charged to them (loans and credit). Fees are charges for services, such as monthly maintenance or transfers. "
 "The ledger balance is the total of posted transactions. The available balance is what the customer can actually spend now: usually the ledger balance minus holds and pending debits. They differ whenever money is reserved but not yet posted."),
("Practical: design a digital account lifecycle",
 "Design the customer and account lifecycle for a digital bank. Draw the states from application to closure, the checks between them, and who or what can move an account from one state to the next. "
 "List what each state allows: for example, a frozen account can receive interest but not send payments."),
)

lesson("introduction-to-financial-transactions", "Introduction to Financial Transactions",
("Why should you know this?",
 "Every banking feature creates, changes or reports on transactions. You need a shared vocabulary for them before you can build or test anything. "
 "Use case 1: A tester asks whether a balance inquiry should create a ledger entry, and you know it's non-monetary. "
 "Use case 2: You design a payments API and choose the right identifiers and statuses. "
 "Use case 3: Support asks the difference between a refund and a reversal, and you can explain it."),
("Monetary and non-monetary transactions",
 "A monetary transaction changes a balance, such as a deposit, withdrawal or payment. A non-monetary transaction doesn't move money, such as a balance inquiry, a change of address or a PIN change. "
 "From the account holder's view, a debit reduces their account balance and a credit increases it."),
("Ways to classify transactions",
 "The course classifies transactions along several dimensions: "
 "1. Financial impact — monetary or non-monetary. 2. Direction — debit or credit. 3. Institution — on-us (both accounts at the same bank) or off-us (different banks). 4. Geography — domestic or cross-border. 5. Initiation — push (the payer sends) or pull (the payee collects with authority). 6. Processing — real-time, near-real-time or batch. 7. Frequency — one-time, recurring or scheduled. 8. Channel — ATM, POS, mobile, web, branch or API. 9. Settlement — gross or net. 10. Currency — single or multi-currency. 11. Authorization — online, or offline where supported."),
("Common transaction types",
 "1. Cash deposit — add physical cash to an account. 2. Cash withdrawal — remove funds via branch or ATM. 3. Internal transfer — move funds within one bank. 4. Interbank transfer — move funds between banks. 5. Wire transfer — electronic payment via a wire system. 6. ACH credit — the sender initiates the payment. 7. ACH debit — an authorized collection. 8. Card purchase — a debit, credit or prepaid payment. 9. Direct debit — an authorized account collection. 10. Standing order — a scheduled customer instruction. 11. Bill payment — pay a service provider."),
("More transaction types",
 "1. Payroll — distribute compensation. 2. Loan disbursement — pay out approved loan funds. 3. Loan repayment — pay principal, interest or fees. 4. Foreign exchange — convert currencies. 5. Refund — return previously paid funds. 6. Reversal — offset a previous transaction. 7. Chargeback — a dispute-related return under card network rules. 8. Interest posting — apply earned or charged interest. 9. Fee assessment — apply a charge. 10. Balance inquiry — retrieve a balance without moving funds."),
("Refunds versus reversals",
 "A refund returns money the merchant already received, usually as a new transaction linked to the original. A reversal offsets an earlier transaction, often because it was an error or didn't complete. "
 "Recurring payments repeat on a schedule, such as a monthly subscription. Scheduled payments run once at a set future date. Domestic transactions stay in one country; international ones cross borders and often currencies."),
("Identifiers, timestamps, references and statuses",
 "Every transaction needs: 1. A unique identifier so it can be found and never processed twice. 2. Timestamps for when it was created, posted and settled. 3. References that link it to the customer's instruction, the original transaction or the payment network. 4. A status showing where it is in its lifecycle, such as pending, posted or failed."),
("Practical: classify 30 transactions",
 "Take a list of 30 transactions and classify each one by type, channel, participants and financial impact. For example: 'Card purchase at a supermarket POS, customer and merchant at different banks, debit to the customer, off-us.' "
 "Note which ones are non-monetary and which ones create more than one ledger entry."),
)

lesson("transaction-processing-fundamentals", "Transaction Processing Fundamentals",
("Why should you know this?",
 "A payment that looks instant to a customer passes through many steps behind the scenes. Bugs and failures happen between those steps. "
 "Use case 1: A card purchase is approved but the merchant hasn't been paid yet, and you know why. "
 "Use case 2: A transfer is stuck in 'pending', and you know which stages to check. "
 "Use case 3: You design a transaction service and decide where funds should be reserved."),
("The transaction lifecycle",
 "Stages vary by payment rail and may run asynchronously or be combined, but the course's lifecycle is: "
 "1. Initiation — submit the request. 2. Authentication — verify the initiating identity. 3. Validation — check account, currency, amount and format. 4. Risk and compliance — apply fraud, sanctions and limit controls. 5. Authorization — permit the transaction and reserve funds where applicable. 6. Routing — identify the destination or payment rail. 7. Execution and posting — process the instruction and record entries. 8. Clearing — exchange and calculate obligations. 9. Settlement — discharge the obligations. 10. Reconciliation — match records and investigate discrepancies. 11. Notification and reporting — communicate outcomes and retain records."),
("Authentication versus authorization",
 "Authentication checks who is making the request, for example with a password, PIN or one-time code. Authorization decides whether this transaction is allowed, for example whether there are enough funds and the limit isn't exceeded. "
 "A customer can be fully authenticated and still have a transaction declined."),
("Limits, screening and holds",
 "Before money moves, the system checks limits (per transaction, daily or by channel), runs fraud and compliance screening, and may place a hold. A hold reserves funds so the available balance drops even though nothing is posted yet. "
 "Holds are released when the transaction posts or when it's cancelled or expires."),
("Posting, clearing and settlement",
 "Posting records the financial entries in the ledger. Clearing is the exchange of transaction details between institutions and the calculation of who owes whom. Settlement is the actual discharge of those obligations, when funds move between institutions. "
 "Authorization does not necessarily mean the merchant has received funds: settlement often happens later."),
("Completion, failure, decline and pending",
 "A transaction ends in one of several outcomes: completed (all required stages are done), declined (authorization was refused), failed (processing couldn't finish), or pending (waiting for processing or confirmation). "
 "Customers and support staff need accurate statuses, so a payment that's pending isn't shown as failed or completed."),
("Example: a $100 card payment",
 "The customer buys from a merchant. The merchant sends an authorization request to its acquirer, which routes it through the card network to the customer's issuing bank. The issuer approves, and the response travels back through the network and acquirer to the merchant, who gives the customer a receipt. "
 "Capture, clearing and settlement follow afterwards, so the merchant receives funds later."),
("Practical: trace two transactions",
 "Trace a debit card purchase and a bank transfer from initiation to completion. For each stage, write which system does the work, what is checked, and what happens to the customer's ledger and available balances."),
)

lesson("banking-accounting-and-ledgers", "Banking Accounting and Ledgers",
("Why should you know this?",
 "The ledger is the source of truth for money. If it doesn't balance, something has gone wrong, and in a bank that's serious. "
 "Use case 1: You implement a transfer and must post two entries that always balance. "
 "Use case 2: A reconciliation fails and you trace it to a reversal posted on one side only. "
 "Use case 3: A customer's available balance is lower than their ledger balance, and you explain the hold."),
("Double-entry bookkeeping",
 "In double-entry bookkeeping every transaction is recorded in at least two accounts, and total debits always equal total credits. "
 "For a bank, customer deposits are liabilities. A liability account increases with a credit and decreases with a debit. So when a customer deposits money, the bank debits cash (an asset increases) and credits the customer's deposit account (a liability increases)."),
("Chart of accounts and ledgers",
 "1. Chart of accounts — the list of all accounts the bank uses, such as cash, loans, customer deposits, fee income and suspense. 2. General ledger — the bank-wide record of all accounts. 3. Subledgers — detailed ledgers, such as one per customer account, that roll up into the general ledger. 4. Journal entries — the individual debit and credit lines recorded for each transaction."),
("Pending and posted, value and posting dates",
 "A pending transaction is known but not yet recorded in the ledger. A posted transaction has its entries recorded. "
 "The posting date is when the entry is recorded. The value date is when the money is considered to move for interest and balance purposes; the two can differ. Holds reduce the available balance without changing the ledger balance."),
("Example: an internal transfer",
 "Customer A has $1,000 and customer B has $500. A transfers $200 to B. While the transfer is initiated and validated, both balances stay at $1,000 and $500. When it posts, A has $800 and B has $700, and it then completes. "
 "In the bank's ledger: debit customer A's deposit liability $200, credit customer B's deposit liability $200. The entries commit atomically, and total customer balances stay at $1,500. This example ignores fees and holds."),
("Trial balance and reconciliation",
 "A trial balance lists every ledger account's balance and checks that total debits equal total credits. If they don't, an entry is missing or wrong. "
 "Reconciliation compares the ledger with other records, such as processor reports and bank statements, and investigates any differences."),
("Practical: double-entry practice",
 "Record these with double-entry accounting: a $500 cash deposit, a $100 ATM withdrawal, a $200 internal transfer, a $5 monthly fee and a reversal of the fee. "
 "For each, write the debit and credit, then produce a trial balance and confirm debits equal credits."),
("Level 1 exit criteria",
 "By the end of Level 1 you should be able to explain how banks operate, classify transactions, describe their lifecycles, and account for their financial impact with double-entry records."),
)
