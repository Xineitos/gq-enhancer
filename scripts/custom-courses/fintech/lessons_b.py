# Fintech: Banking & Transaction Processing — lessons, Level 2 (Intermediate).
from coursekit import lesson

lesson("payment-systems-and-payment-rails", "Payment Systems and Payment Rails",
("Why should you know this?",
 "Choosing the wrong payment rail makes a product slow, expensive or unable to do what customers need. "
 "Use case 1: A payroll product needs to pay 2,000 employees cheaply by Friday, and you pick a batch rail. "
 "Use case 2: A property purchase needs a large payment that settles with finality the same day, and you pick RTGS or a wire. "
 "Use case 3: A peer-to-peer app needs money to arrive in seconds, and you pick an instant payment system."),
("On-us and off-us",
 "An on-us transaction moves money between two accounts at the same bank, so the bank can process it internally. An off-us transaction involves a different bank, so it must travel over a payment rail and be cleared and settled between institutions."),
("The main payment rails",
 "A payment rail is the network and rules that move money between institutions: "
 "1. ACH (automated clearing house) — batch processing of many lower-value payments, such as payroll and bill payments, usually settled net. "
 "2. RTGS (real-time gross settlement) — high-value payments settled individually and immediately in central bank money, with finality. "
 "3. Wires — electronic transfers, often high value or international, typically processed individually. "
 "4. Instant payments — real-time systems where funds reach the recipient in seconds, around the clock where supported. "
 "5. Card networks — route card authorizations, clearing and settlement between issuers and acquirers. "
 "6. Mobile and digital wallets — apps that initiate payments over cards, bank transfers or their own balances."),
("Batch versus real-time, push versus pull",
 "Batch processing collects many payments and processes them together at set times, which is efficient but slower. Real-time processing handles each payment as it arrives. "
 "A push payment is initiated by the payer, such as a bank transfer. A pull payment is initiated by the payee with the payer's authority, such as a direct debit or an ACH debit."),
("Gross versus net settlement",
 "Gross settlement settles each payment individually and in full. It's safer because each payment is final on its own, but it needs more liquidity. "
 "Net settlement adds up what each bank owes the others over a period and settles only the difference. It needs less liquidity but settles later, so there's more risk in between."),
("Cut-off times and business days",
 "Many rails only process during set hours. A payment submitted after the cut-off time is processed the next business day. Weekends and public holidays are usually not business days. "
 "Products must show customers realistic delivery dates and handle payments that cross a cut-off or holiday."),
("Practical: choose the right rail",
 "Compare the rails on speed, cost, value limits, settlement type and availability. Then pick a rail for each scenario and justify it: monthly payroll, an urgent same-day property payment, splitting a dinner bill with a friend, a monthly gym membership, and paying an overseas supplier."),
)

lesson("card-payment-processing", "Card Payment Processing",
("Why should you know this?",
 "Card payments involve more parties than most people realise, and each takes a fee and has its own rules. "
 "Use case 1: A merchant asks why a $100 sale didn't pay out $100, and you can explain interchange and fees. "
 "Use case 2: A customer disputes a purchase and you know how a chargeback flows. "
 "Use case 3: You build online checkout and need to support 3-D Secure and tokenization."),
("Card types and channels",
 "Debit cards spend from a bank account, credit cards spend against a credit limit and prepaid cards spend a preloaded balance. "
 "Card-present payments happen in person at a terminal, often using the chip (EMV). Card-not-present payments happen online or by phone, where fraud risk is higher, so extra checks like 3-D Secure are used."),
("The participants",
 "1. Cardholder — the customer paying. 2. Merchant — the business being paid. 3. Gateway — passes payment details securely from the merchant's checkout to the processor. 4. Processor — handles the technical processing of transactions. 5. Acquirer — the merchant's bank, which accepts card payments for the merchant. 6. Card network — such as Visa or Mastercard, routes messages and sets the rules between acquirers and issuers. 7. Issuer — the cardholder's bank, which approves or declines and bills the cardholder."),
("Authorization, capture, clearing and settlement",
 "Authorization doesn't mean the merchant has the money; it arrives after clearing and settlement. The four stages are: "
 "1. Authorization — the issuer checks the card, funds and risk, approves or declines, and places a hold. 2. Capture — the merchant confirms it wants the authorized amount. 3. Clearing — transaction details are exchanged through the network so each party knows what's owed. 4. Settlement — funds move from the issuer through the network to the acquirer, which pays the merchant."),
("Fees and interchange",
 "Interchange is a fee paid by the acquirer to the issuer on each transaction, set by the card network. The merchant also pays fees to its acquirer and processor. Together these mean the merchant receives less than the full sale amount."),
("Security: tokenization, EMV and 3-D Secure",
 "Tokenization replaces the real card number with a token that's useless if stolen. EMV chips create a unique code for each card-present payment, making cloned cards much harder to use. 3-D Secure adds an extra check with the issuer for online payments, such as a one-time code or an app approval."),
("Refunds, disputes and chargebacks",
 "A refund is initiated by the merchant to return money. A dispute is raised by the cardholder with their issuer. If the dispute is upheld, the issuer reverses the payment through the network as a chargeback, and the merchant can respond with evidence under the network's rules."),
("Practical: simulate a card payment",
 "Simulate a $100 card payment across all participants: cardholder, merchant, gateway, processor, acquirer, network and issuer. For each step, record the message sent, the response and the effect on the cardholder's available balance. Then add a refund and a chargeback and show how each flows back."),
)

lesson("bank-transfers-and-cross-border-payments", "Bank Transfers and Cross-Border Payments",
("Why should you know this?",
 "International payments are slow, costly and opaque for many customers, and fintechs often compete exactly here. "
 "Use case 1: A recipient in the US receives less than the sender in Jamaica sent, and you explain FX and intermediary fees. "
 "Use case 2: A payment is held for sanctions screening, and you understand why. "
 "Use case 3: You integrate with SWIFT messaging and know it doesn't move the money itself."),
("Domestic transfers",
 "An intrabank transfer moves money between accounts at the same bank. An interbank transfer moves money between banks over a domestic rail, such as an EFT (electronic funds transfer) system, ACH or RTGS."),
("International wires and SWIFT",
 "SWIFT is a global network that carries payment messages between banks. SWIFT provides messaging, not settlement: it tells banks what to pay, while the money moves through accounts the banks hold with each other. "
 "ISO 20022 is the modern standard for structured payment messages, with richer data than older formats."),
("Correspondent banks, Nostro and Vostro",
 "When the sending and receiving banks have no direct relationship, the payment goes through correspondent or intermediary banks. "
 "A Nostro account is 'our account with you': an account a bank holds at a foreign bank, usually in that country's currency. A Vostro account is 'your account with us': the same account seen from the foreign bank's side."),
("FX, spreads and fees",
 "Foreign exchange (FX) converts the sender's currency into the recipient's. The exchange spread is the difference between the rate a bank buys and sells at, which is part of its income. Sending banks, intermediary banks and receiving banks may each charge fees, which is why the amount received can be less than expected."),
("Compliance, tracking and investigations",
 "Cross-border payments are checked against sanctions lists and screened for financial crime before they're sent. Payments can be tracked through the chain of banks, and when one goes missing or arrives short, banks open an investigation to find where it stopped."),
("Example: an international transfer",
 "The sender instructs the originating bank. The originating bank sends a payment message over a financial messaging network to the beneficiary bank. Settlement happens through the relevant accounts, via correspondent banks where required. The beneficiary bank credits the recipient. Each bank performs its own validation, compliance checks and processing."),
("Practical: Jamaica to the US",
 "Trace a payment from a bank in Jamaica to a bank in the US. Show the possible intermediary banks, the currency conversion from JMD to USD, where fees could be taken, the compliance checks, and how long each step might take."),
)

lesson("clearing-settlement-and-reconciliation", "Clearing, Settlement and Reconciliation",
("Why should you know this?",
 "Money is only safe when every record agrees. Reconciliation is how banks prove that, and it's one of the most common fintech engineering jobs. "
 "Use case 1: Your ledger says a payment settled but the processor's report doesn't have it, and you investigate the gap. "
 "Use case 2: A batch arrives twice and you detect the duplicates before they're posted. "
 "Use case 3: Unexplained amounts sit in a suspense account, and you clear them."),
("Authorization, clearing and settlement",
 "These are three different things: authorization approves the transaction and may reserve funds; clearing exchanges the details and works out obligations between institutions; settlement actually moves the money to discharge those obligations. "
 "A clearing house is an organisation that receives transactions from many banks, calculates what each owes and arranges settlement. Banks settle through settlement accounts, often at the central bank."),
("Settlement concepts",
 "1. Gross settlement — each payment settled individually. 2. Net settlement — obligations offset and only the difference settled. 3. Finality — the point after which a settled payment can't be reversed by the system. 4. Settlement cycles — the schedule of settlement runs. 5. Intraday processing — settlement during the day. 6. End-of-day processing — batch jobs that close the day, post interest and fees and produce reports."),
("What reconciliation compares",
 "Reconciliation matches records from different sources: the bank statement against the ledger, the processor's report against the ledger, and settlement reports against expected obligations. Each record should match on identifier, amount, date and status."),
("Suspense accounts",
 "A suspense account temporarily holds amounts that can't yet be matched or allocated, so the books still balance while the item is investigated. Items in suspense must be resolved and cleared, not left there."),
("Common discrepancies",
 "1. Missing transactions — in one record but not the other. 2. Duplicate transactions — recorded twice. 3. Unmatched transactions — present in both but with different amounts, dates or references. 4. Timing differences — correct records that fall on different days because of cut-offs."),
("Exception resolution",
 "Each discrepancy becomes an exception: identify it, investigate the source records, find the cause, correct the right record with proper entries, and document the resolution."),
("Practical: reconcile three reports",
 "Reconcile a simulated ledger, a processor report and a settlement report. Find missing, duplicate and mismatched items, decide which record is wrong in each case, and write the correcting entries."),
)

lesson("transaction-exceptions-and-dispute-management", "Transaction Exceptions and Dispute Management",
("Why should you know this?",
 "Most customer complaints in banking are about transactions that went wrong. Handling them correctly protects both the customer and the bank. "
 "Use case 1: A customer was debited but the recipient never got the money, and you investigate where it stopped. "
 "Use case 2: An API timed out after debiting an account, and you check the real status before retrying. "
 "Use case 3: A customer disputes a card charge, and you gather the evidence for a chargeback."),
("Failed, declined, pending and stuck",
 "1. Declined — authorization refused, such as for insufficient funds. 2. Rejected or failed — the request was invalid or processing couldn't finish, such as invalid account details. 3. Pending — waiting for processing or confirmation. 4. Stuck — pending far longer than expected, which needs investigation."),
("Technical failures",
 "After a timeout, check the transaction's actual status before trying again, or you risk a duplicate. The common technical failures are: "
 "1. Network timeouts — the caller doesn't know whether the other side processed the request. 2. Duplicate transactions — the same instruction processed twice, often after a retry. 3. Partial failures — one step succeeded and another didn't, such as a debit without the matching credit."),
("Refunds, reversals and compensating transactions",
 "Financial records are never edited or deleted to fix mistakes; they're corrected with new entries so the audit trail stays complete. The three ways to correct a transaction are: "
 "1. Refund — return funds, fully or partially, as a new linked transaction. 2. Reversal — offset an earlier transaction. 3. Compensating transaction — a new transaction that undoes the effect of an earlier one, used when the original can't simply be deleted."),
("Disputes and chargebacks",
 "A dispute is a customer challenging a transaction. For cards, an upheld dispute leads to a chargeback under network rules. Both sides provide evidence, such as receipts, delivery proof or communications, within set time limits."),
("Exception queues and manual intervention",
 "Transactions the system can't resolve automatically go into exception queues for operations staff. Each item needs enough context to investigate, a clear owner, and an audit trail of what was done. Customers should be kept informed with accurate, honest status updates."),
("Practical: the missing transfer",
 "A customer's account was debited for a transfer, but the recipient says the money never arrived. Investigate: check the transaction status, the ledger entries, the payment rail records and settlement, and decide whether to wait, trace, reverse or refund. Write the customer update."),
)

lesson("financial-risk-fraud-and-regulatory-compliance", "Financial Risk, Fraud and Regulatory Compliance",
("Why should you know this?",
 "Banks must manage risk and obey financial crime laws, and software is how most of these controls are applied. "
 "Use case 1: An unusually large cash deposit triggers a compliance review, and you built the rule that flagged it. "
 "Use case 2: A new customer must pass KYC before their account opens. "
 "Use case 3: You handle card data and need to meet PCI DSS."),
("Types of financial risk",
 "1. Credit risk — borrowers don't repay. 2. Market risk — losses from changes in interest rates, exchange rates or prices. 3. Liquidity risk — not having enough cash to meet obligations. 4. Operational risk — losses from failed processes, systems, people or external events. 5. Settlement risk — one party pays but doesn't receive what it's owed."),
("Fraud typologies",
 "Common fraud types include card fraud, account takeover (someone gains control of a real customer's account), identity fraud (opening accounts with stolen or fake identities), authorized push payment scams (customers tricked into sending money) and internal fraud by staff. Detection looks for patterns that differ from a customer's normal behaviour."),
("Know your customer and anti-money laundering",
 "1. KYC (know your customer) — verify who an individual customer is. 2. KYB (know your business) — verify a business and its owners. 3. Due diligence — assess the risk a customer poses; enhanced due diligence applies to higher-risk customers. 4. AML (anti-money laundering) — detect and prevent disguising the source of illegal money. 5. CTF (counter-terrorist financing) — prevent funds reaching terrorism. 6. PEPs (politically exposed persons) — public officials and their associates, who need extra scrutiny. 7. Sanctions screening — checking customers and payments against government sanctions lists."),
("Monitoring and reporting",
 "Transaction monitoring rules flag unusual activity, such as large or rapid transfers. When activity looks suspicious, the bank files a suspicious activity report with the relevant authority. Banks must also produce regular regulatory reports."),
("Data protection and audit",
 "PCI DSS is the security standard for anyone handling card data. Data privacy laws govern how customer information is collected, used and kept. Audit trails record who did what and when, so actions can be reviewed and proven."),
("Practical: review synthetic transactions",
 "Review a set of synthetic transactions and identify patterns that need investigation: structuring (many deposits just under a reporting threshold), sudden large international transfers, rapid in-and-out movements and activity inconsistent with the customer's profile."),
("Level 2 exit criteria",
 "By the end of Level 2 you should be able to trace payment flows, investigate failures, reconcile records, and identify risk and compliance requirements."),
)
