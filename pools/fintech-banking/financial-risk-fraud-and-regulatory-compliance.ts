import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-risk-fraud-and-regulatory-compliance",
  "idPrefix": "fin.risk",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "How are most bank risk and financial crime controls applied?",
      "options": [
        "Only on paper",
        "By customers",
        "Through software",
        "They aren't applied"
      ],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An unusually large cash deposit triggers a compliance review. What created the alert?",
      "options": ["A chargeback from the customer's bank", "Interest posting on the account", "A card network's risk system", "A transaction monitoring rule"],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Types of financial risk",
      "question": "Borrowers failing to repay is which risk?",
      "options": [
        "Market risk",
        "Credit risk",
        "Liquidity risk",
        "Settlement risk"
      ],
      "correct": 1,
      "explanation": "Credit."
    },
    {
      "section": "Types of financial risk",
      "question": "Losses from changes in interest rates, exchange rates or prices are which risk?",
      "options": [
        "Credit risk",
        "Operational risk",
        "Market risk",
        "Settlement risk"
      ],
      "correct": 2,
      "explanation": "Market."
    },
    {
      "section": "Types of financial risk",
      "question": "Not having enough cash to meet obligations is which risk?",
      "options": [
        "Market risk",
        "Liquidity risk",
        "Credit risk",
        "Fraud"
      ],
      "correct": 1,
      "explanation": "Liquidity."
    },
    {
      "section": "Types of financial risk",
      "question": "Losses from failed processes, systems, people or external events are which risk?",
      "options": [
        "Credit risk",
        "Market risk",
        "Liquidity risk",
        "Operational risk"
      ],
      "correct": 3,
      "explanation": "Operational."
    },
    {
      "section": "Types of financial risk",
      "question": "One party pays but doesn't receive what it's owed. Which risk?",
      "options": [
        "Settlement risk",
        "Credit risk",
        "Market risk",
        "Liquidity risk"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Types of financial risk",
      "question": "A system outage stops payments for a day. Which risk materialised?",
      "options": [
        "Operational risk",
        "Market risk",
        "Credit risk",
        "Settlement risk"
      ],
      "correct": 0,
      "explanation": "Operational."
    },
    {
      "section": "Types of financial risk",
      "question": "The USD falls sharply against the JMD and the bank's USD positions lose value. Which risk?",
      "options": [
        "Credit risk",
        "Market risk",
        "Liquidity risk",
        "Fraud risk"
      ],
      "correct": 1,
      "explanation": "A loss from moving market prices — here an exchange rate — is market risk."
    },
    {
      "section": "Fraud typologies",
      "question": "Someone gains control of a real customer's account. What is this?",
      "options": [
        "Identity fraud",
        "Internal fraud",
        "Account takeover",
        "Card skimming only"
      ],
      "correct": 2,
      "explanation": "ATO."
    },
    {
      "section": "Fraud typologies",
      "question": "Opening accounts with stolen or fake identities is what?",
      "options": [
        "Identity fraud",
        "Account takeover",
        "Market risk",
        "Chargeback"
      ],
      "correct": 0,
      "explanation": "Identity fraud."
    },
    {
      "section": "Fraud typologies",
      "question": "A customer is tricked into sending money to a scammer. What is this called?",
      "options": ["An authorized push payment scam", "An account takeover by a hacker", "Internal fraud by a bank employee", "Card skimming at a cash machine"],
      "correct": 0,
      "explanation": "APP scam."
    },
    {
      "section": "Fraud typologies",
      "question": "Fraud committed by bank staff is what?",
      "options": [
        "Identity fraud",
        "Market risk",
        "Account takeover",
        "Internal fraud"
      ],
      "correct": 3,
      "explanation": "Internal."
    },
    {
      "section": "Fraud typologies",
      "question": "How does fraud detection usually spot fraud?",
      "options": ["Random selection of payments to check", "Customers' birthdays and ages", "The colours customers choose for accounts", "Patterns unlike the customer's usual behaviour"],
      "correct": 3,
      "explanation": "Anomalies."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "What does KYC stand for?",
      "options": [
        "Keep your card",
        "Know your currency",
        "Know your customer",
        "Key yield calculation"
      ],
      "correct": 2,
      "explanation": "KYC."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "What does KYB mean?",
      "options": ["Keep your balance above a minimum", "Know your bank before opening an account", "Key business budget for a company", "Know your business: verifying firms and owners"],
      "correct": 3,
      "explanation": "KYB."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "What is due diligence?",
      "options": ["Assessing the risk a customer poses", "A loan product for new customers", "A payment rail for risky payments", "A card fee for high-risk customers"],
      "correct": 0,
      "explanation": "Due diligence."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "Who gets enhanced due diligence?",
      "options": [
        "Higher-risk customers",
        "Every customer equally",
        "No one",
        "Only staff"
      ],
      "correct": 0,
      "explanation": "EDD."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "What does AML aim to prevent?",
      "options": ["Card cloning, and nothing else", "Disguising the source of illegal money", "Late payments on loans and cards", "Branch closures in remote areas"],
      "correct": 1,
      "explanation": "AML."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "What does CTF stand for?",
      "options": [
        "Card transaction fee",
        "Counter-terrorist financing",
        "Central treasury fund",
        "Customer transfer form"
      ],
      "correct": 1,
      "explanation": "CTF."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "Who are PEPs?",
      "options": ["Politically exposed persons and their associates", "Premium e-payment users with high limits", "Payment exception processors in operations", "Private equity partners who own the bank"],
      "correct": 0,
      "explanation": "PEPs."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "Why do PEPs need extra scrutiny?",
      "options": ["Their roles raise corruption and laundering risk", "They pay more fees than other customers", "They're always fraudsters, by definition", "Regulators don't require anything extra"],
      "correct": 0,
      "explanation": "Risk."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "What is sanctions screening?",
      "options": ["Checking each customer's credit score", "Checking parties against sanctions lists", "Checking the expiry dates on customer cards", "Checking interest rates on every account"],
      "correct": 1,
      "explanation": "Sanctions."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "A new business customer must have its owners verified. Which process?",
      "options": [
        "KYC only for staff",
        "Chargeback",
        "KYB",
        "Reconciliation"
      ],
      "correct": 2,
      "explanation": "KYB."
    },
    {
      "section": "Monitoring and reporting",
      "question": "What do transaction monitoring rules do?",
      "options": ["Flag unusual activity, e.g. rapid transfers", "Set the interest rates for each account", "Approve every payment without any review", "Issue new cards to customers who are flagged"],
      "correct": 0,
      "explanation": "Monitoring."
    },
    {
      "section": "Monitoring and reporting",
      "question": "When activity looks suspicious, what does the bank file?",
      "options": ["A suspicious activity report to the authority", "A chargeback on the customer's card", "A new loan for the customer", "A refund of the suspicious payment"],
      "correct": 0,
      "explanation": "SAR."
    },
    {
      "section": "Monitoring and reporting",
      "question": "Besides suspicious activity reports, what must banks produce regularly?",
      "options": [
        "Marketing reports only",
        "Regulatory reports",
        "Nothing",
        "Card designs"
      ],
      "correct": 1,
      "explanation": "Reporting."
    },
    {
      "section": "Data protection and audit",
      "question": "What is PCI DSS?",
      "options": ["The security standard for handling card data", "A payment rail for card transactions", "A three-letter currency code", "A loan type for card holders"],
      "correct": 0,
      "explanation": "PCI DSS."
    },
    {
      "section": "Data protection and audit",
      "question": "What do data privacy laws govern?",
      "options": ["Exchange rates for foreign payments", "Interest rates on savings accounts", "How customer data is collected and kept", "Branch opening hours for customers"],
      "correct": 2,
      "explanation": "Privacy."
    },
    {
      "section": "Data protection and audit",
      "question": "What do audit trails record?",
      "options": [
        "Who did what and when",
        "Customer birthdays",
        "Marketing budgets",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Audit trail."
    },
    {
      "section": "Data protection and audit",
      "question": "A company stores card numbers. Which standard must it meet?",
      "options": [
        "ISO 20022",
        "PCI DSS",
        "EMV only",
        "SWIFT"
      ],
      "correct": 1,
      "explanation": "PCI."
    },
    {
      "section": "Practical: review synthetic transactions",
      "question": "Many deposits just under a reporting threshold suggest what?",
      "options": [
        "Structuring",
        "Normal saving",
        "Interest posting",
        "A chargeback"
      ],
      "correct": 0,
      "explanation": "Structuring."
    },
    {
      "section": "Practical: review synthetic transactions",
      "question": "Which pattern should be investigated in the practical?",
      "options": [
        "Monthly salary deposits",
        "Sudden large international transfers",
        "Regular small grocery purchases",
        "Interest posting"
      ],
      "correct": 1,
      "explanation": "Red flag."
    },
    {
      "section": "Practical: review synthetic transactions",
      "question": "Money arriving and leaving an account rapidly is which red flag?",
      "options": ["Rapid in-and-out movement", "Normal saving behaviour", "Regular loan repayment", "Routine fee assessment"],
      "correct": 0,
      "explanation": "Pass-through."
    },
    {
      "section": "Practical: review synthetic transactions",
      "question": "A student's account suddenly receives large business payments. Which red flag?",
      "options": ["Activity inconsistent with the customer's profile", "Structuring, and nothing else", "Normal behaviour for a student account", "Interest posting on a savings balance"],
      "correct": 0,
      "explanation": "Profile mismatch."
    },
    {
      "section": "Level 2 exit criteria",
      "question": "Which is a Level 2 exit criterion?",
      "options": [
        "Design a digital bank architecture",
        "Implement sagas",
        "Write a CBDC",
        "Identify risk and compliance requirements"
      ],
      "correct": 3,
      "explanation": "Level 2."
    },
    {
      "section": "Level 2 exit criteria",
      "question": "Which is NOT a Level 2 exit criterion?",
      "options": ["Trace payment flows end to end", "Investigate transaction failures", "Reconcile records across systems", "Design a full digital bank architecture"],
      "correct": 3,
      "explanation": "That's Level 3."
    },
    {
      "section": "Types of financial risk",
      "question": "Which risk is about counterparties failing in the middle of an exchange of payments?",
      "options": [
        "Market risk",
        "Operational risk",
        "Credit card risk",
        "Settlement risk"
      ],
      "correct": 3,
      "explanation": "Settlement."
    },
    {
      "section": "Fraud typologies",
      "question": "A fraudster steals login details and changes the customer's phone number. Which fraud?",
      "options": [
        "Identity fraud",
        "Internal fraud",
        "Structuring",
        "Account takeover"
      ],
      "correct": 3,
      "explanation": "ATO."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "Which check happens before a payment to an overseas party is released?",
      "options": [
        "Interest posting",
        "Sanctions screening",
        "Capture",
        "Fee assessment"
      ],
      "correct": 1,
      "explanation": "Sanctions."
    },
    {
      "section": "Monitoring and reporting",
      "question": "Who receives a suspicious activity report?",
      "options": [
        "The customer",
        "The merchant",
        "The relevant authority",
        "The card network"
      ],
      "correct": 2,
      "explanation": "Authority."
    },
    {
      "section": "Data protection and audit",
      "question": "Why do banks need audit trails?",
      "options": ["To speed up payments between banks", "To raise interest rates on loans", "For marketing about transparency", "So actions can be reviewed and proven"],
      "correct": 3,
      "explanation": "Proof."
    },
    {
      "section": "Why should you know this?",
      "question": "A new customer must pass checks before their account opens. Which process?",
      "options": [
        "KYC",
        "Chargeback",
        "Settlement",
        "Capture"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "You handle card data. Which standard applies?",
      "options": [
        "ISO 20022",
        "PCI DSS",
        "SWIFT MT",
        "RTGS"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Fraud typologies",
      "question": "Which fraud is hardest to stop with login security, because the real customer sends the money?",
      "options": ["Account takeover by a hacker", "Authorized push payment scams", "Card cloning at a terminal", "Identity fraud at onboarding"],
      "correct": 1,
      "explanation": "APP."
    },
    {
      "section": "Know your customer and anti-money laundering",
      "question": "AML vs CTF: which focuses on funds reaching terrorism?",
      "options": [
        "AML",
        "KYC",
        "PCI DSS",
        "CTF"
      ],
      "correct": 3,
      "explanation": "CTF."
    },
    {
      "section": "Types of financial risk",
      "question": "Which risk does the bank face if many depositors withdraw at once?",
      "options": [
        "Market risk",
        "Credit risk",
        "Liquidity risk",
        "Settlement risk"
      ],
      "correct": 2,
      "explanation": "Bank run."
    },
    {
      "section": "Monitoring and reporting",
      "question": "A monitoring rule flags every transaction over $1. What's the problem?",
      "options": ["Far too many false alerts to investigate", "It's perfect, since nothing is missed", "It only misses fraud, nothing else", "It's illegal under monitoring rules"],
      "correct": 0,
      "explanation": "Tuning."
    },
    {
      "section": "Types of financial risk",
      "question": "Name the five financial risks in the lesson.",
      "options": ["Fraud, theft, typing errors, delays, costs", "Credit, market, liquidity, ops, settlement", "KYC, KYB, AML, CTF and PEP screening", "Gross, net, final, intraday, batch"],
      "correct": 1,
      "explanation": "Five risks."
    },
    {
      "section": "Practical: review synthetic transactions",
      "question": "What kind of data does the review practical use?",
      "options": [
        "Real customer accounts",
        "Live card data",
        "Social media posts",
        "Synthetic transactions"
      ],
      "correct": 3,
      "explanation": "Synthetic."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"This deposit meets the rule below. What happens?","options":["A compliance review is opened for it","A suspicious activity report is filed at once","The deposit is rejected and returned","Nothing, as the customer has no prior alerts"],"correct":0,"explanation":"The monitoring rule flags the deposit and opens a review. A suspicious activity report is only filed if the review finds the activity suspicious.","code":"Rule LARGE_CASH_DEPOSIT\n  when:   type = cash AND amount >= 10,000.00\n  action: open a compliance review\nEvent:  cash deposit, 12,500.00, account acc-881\nCustomer profile: no prior alerts"},
    {"section":"Why should you know this?","question":"What is wrong with this onboarding flow?","options":["Step 4 should come before step 1","Step 1 isn't needed if KYC runs later","Step 3 must pass before step 2","Nothing; KYC can follow account opening"],"correct":2,"explanation":"A new customer must pass KYC before their account opens. Opening the account and issuing a card before verification gets this backwards.","code":"Onboarding flow v2\n  1  collect name, address and ID document\n  2  open the account and issue a debit card\n  3  run KYC identity verification (next day, in background)\n  4  send the welcome email"},
    {"section":"Why should you know this?","question":"Which of these controls is about data protection rather than financial crime?","options":["A rule flagging a large cash deposit","Meeting PCI DSS when handling card data","A new customer passing KYC","Screening a payment against sanctions lists"],"correct":1,"explanation":"PCI DSS is the security standard for anyone handling card data. The other three are financial crime controls (monitoring, KYC, sanctions)."},
    {"section":"Types of financial risk","question":"Which entry in this risk register is liquidity risk?","options":["Entry 1","Entry 4","Entry 5","Entry 2"],"correct":3,"explanation":"Liquidity risk is not having enough cash to meet obligations, as in entry 2. Entry 1 is credit risk, 4 settlement risk and 5 market risk.","code":"1  Borrower is three months behind on loan repayments\n2  Bank can't meet Friday's withdrawals; cash is tied up\n3  Core banking down 6 hours after a failed upgrade\n4  Bank paid its side of an FX trade; the other side never delivered\n5  Bond holdings lose value as interest rates rise"},
    {"section":"Types of financial risk","question":"In the same register, which entry is settlement risk?","options":["Entry 1","Entry 2","Entry 4","Entry 3"],"correct":2,"explanation":"Settlement risk is one party paying but not receiving what it's owed. Entry 3 is operational risk.","code":"1  Borrower is three months behind on loan repayments\n2  Bank can't meet Friday's withdrawals; cash is tied up\n3  Core banking down 6 hours after a failed upgrade\n4  Bank paid its side of an FX trade; the other side never delivered\n5  Bond holdings lose value as interest rates rise"},
    {"section":"Types of financial risk","question":"Which risk is shown, and how much is at stake?","options":["Settlement risk, on the 500,000.00 paid","Market risk, on the 500,000.00 paid","Credit risk, on the EUR still due","Liquidity risk, on Bank Z's cash"],"correct":0,"explanation":"Bank A has paid its side but will not receive what it's owed, which is settlement risk. The full 500,000.00 it already paid is exposed.","code":"FX trade FX-220\n  09:00  Bank A pays 500,000.00 USD to Bank Z\n  12:00  Bank Z fails and stops all payments\n  15:00  Bank Z was due to deliver the agreed EUR to Bank A\n  15:00  no EUR received by Bank A"},
    {"section":"Types of financial risk","question":"What loss is shown, and which risk caused it?","options":["400,000.00 from credit risk","9,600,000.00 from liquidity risk","400,000.00 from operational risk","400,000.00 from market risk"],"correct":3,"explanation":"The holdings lost 10,000,000 - 9,600,000 = 400,000.00 because interest rates changed, which is market risk. No issuer defaulted, so it isn't credit risk.","code":"Fixed-rate bond holdings\n  value on 1 March:     10,000,000.00\n  market interest rates rise by 1%\n  value on 31 March:     9,600,000.00\nNo bond issuer has missed a payment"},
    {"section":"Types of financial risk","question":"A clerk keys a payment of 100,000 instead of 10,000. Which risk has materialised?","options":["Market risk","Operational risk","Credit risk","Settlement risk"],"correct":1,"explanation":"Operational risk covers losses from failed processes, systems, people or external events. A keying error is a failure of people and process."},
    {"section":"Types of financial risk","question":"Which statement about financial risk types is false?","options":["Settlement risk is a borrower missing a repayment","Credit risk is borrowers not repaying","Liquidity risk is lacking cash to meet obligations","Market risk comes from rate and price changes"],"correct":0,"explanation":"A borrower not repaying is credit risk. Settlement risk is one party paying but not receiving what it's owed."},
    {"section":"Fraud typologies","question":"Which fraud type does this application suggest?","options":["Account takeover","Internal fraud","Identity fraud","Authorized push payment scam"],"correct":2,"explanation":"Opening accounts with stolen or fake identities is identity fraud. No existing account is being taken over here; this is a new application.","code":"Application APP-5512 to open a current account\n  name:        R. Clarke\n  ID number:   matches a person reported deceased in 2024\n  same ID used on 4 other applications this week\n  address:     a parcel-forwarding service"},
    {"section":"Fraud typologies","question":"Which fraud type is this?","options":["Account takeover by a criminal","Authorized push payment scam","Card fraud at a terminal","Identity fraud at onboarding"],"correct":1,"explanation":"The real customer was tricked into sending the money themselves, which is an authorized push payment scam. Nobody else took control of the account.","code":"Customer chat, 03-04\n  \"Someone from 'bank security' called and said my account\n   was at risk. They told me to move my savings to a safe\n   account, so I sent 8,000.00 from my own app, logged in\n   using my own password.\""},
    {"section":"Fraud typologies","question":"Which fraud type do these activity logs point to?","options":["Account takeover","Identity fraud","Card fraud","Internal fraud"],"correct":3,"explanation":"Fraud committed by the bank's own staff is internal fraud. T-14 is using staff powers to benefit a relative's account.","code":"Teller T-14 activity, March\n  waived fees on account acc-77 (T-14's relative) 30 times\n  raised the daily limit on acc-77 at 02:10 on 03-09\n  approved own override request for acc-77\n  no other teller touched acc-77"},
    {"section":"Fraud typologies","question":"Why is today's card activity flagged?","options":["Any 14 payments in a day are flagged for everyone","Card payments abroad are always treated as fraud","It differs sharply from the customer's normal behaviour","The average amount is above a fixed fraud limit"],"correct":2,"explanation":"Detection looks for patterns that differ from a customer's normal behaviour. Many larger payments abroad in half an hour is unlike anything this customer usually does.","code":"Customer acc-301 usual card use (last 6 months)\n  5-10 payments a day, all in Kingston, average 40.00\nToday, 14:00-14:30\n  14 payments abroad, average 480.00\nNo travel notice on file for this customer"},
    {"section":"Fraud typologies","question":"Which case is account takeover?","options":["Case B","Case A","Case C","Case D"],"correct":0,"explanation":"Account takeover is someone gaining control of a real customer's account. A is identity fraud, C an authorized push payment scam and D internal fraud.","code":"A  A stolen identity is used to open a savings account\nB  A criminal logs into a real customer's account and\n   changes the email and phone number\nC  A customer is persuaded to pay into a fake \"investment\"\nD  A staff member moves money from dormant accounts"},
    {"section":"Fraud typologies","question":"Which statement about fraud types is false?","options":["Account takeover targets a real customer's account","In an APP scam the customer sends the money","Internal fraud is committed by the bank's staff","Identity fraud is taking over an existing account"],"correct":3,"explanation":"Identity fraud is opening accounts with stolen or fake identities. Gaining control of an existing customer's account is account takeover."},
    {"section":"Know your customer and anti-money laundering","question":"Which check is still missing before this business account opens?","options":["KYC on the bank's own staff","KYB on the company's owners and directors","A PCI DSS assessment of the company","A chargeback check on the company"],"correct":1,"explanation":"KYB verifies a business and its owners. The company itself is verified, but the people behind it are not yet.","code":"New business customer: Acme Trading Ltd\n  company registration:     verified\n  registered address:       verified\n  directors' identities:    not checked\n  owners (shareholders):    not checked"},
    {"section":"Know your customer and anti-money laundering","question":"Which applicant needs enhanced due diligence?","options":["C-2","C-1","C-3","C-4"],"correct":0,"explanation":"PEPs are public officials and their associates, who need extra scrutiny. C-2 is a minister's associate, a higher-risk customer for enhanced due diligence.","code":"C-1  salaried nurse, domestic payments only\nC-2  brother of the serving minister of finance\nC-3  student, account for a monthly allowance\nC-4  retired teacher, pension paid in monthly\nNo applicant has prior alerts"},
    {"section":"Know your customer and anti-money laundering","question":"What should happen to this payment?","options":["Release it, since the payer passed KYC","Release it, then report the match later","Hold it; the payee matches a sanctions list","Split it into smaller payments and release"],"correct":2,"explanation":"Sanctions screening checks customers and payments against government sanctions lists. A match on the payee means the payment must not simply be released, whatever the payer's KYC status.","code":"Outgoing payment PAY-7781   42,000.00\n  payee:              Northwind Trading\n  screening result:   exact match on a government sanctions list\n  payer KYC status:   verified\n  status:             awaiting release"},
    {"section":"Know your customer and anti-money laundering","question":"Which line in this glossary is wrong?","options":["The KYC line","The CTF line","The KYB line","The PEP line"],"correct":1,"explanation":"Detecting and preventing the disguising of illegal money is AML. CTF (counter-terrorist financing) is about preventing funds reaching terrorism.","code":"KYC  verify who an individual customer is\nKYB  verify a business and its owners\nCTF  detect and prevent disguising the source of illegal money\nPEP  public officials and their associates\nEDD  extra due diligence for higher-risk customers"},
    {"section":"Know your customer and anti-money laundering","question":"Which concern does this pattern raise most directly?","options":["PEP screening of the depositor","PCI DSS: protecting card data in transit","KYB: verifying Shell Co's directors","AML: disguising where the money came from"],"correct":3,"explanation":"Moving cash through several accounts and an overseas company and back as a \"loan\" disguises its source, which is what AML exists to detect and prevent.","code":"Week 1  48,000 cash paid into 5 accounts at different branches\nWeek 2  all 5 accounts wire the money to Shell Co (overseas)\nWeek 3  Shell Co pays 47,000 back to the depositor as a \"loan\"\nNo business reason is given for any step\nThe depositor's source of the cash is unknown"},
    {"section":"Know your customer and anti-money laundering","question":"Which statement about due diligence is false?","options":["Enhanced due diligence is for higher-risk customers","PEPs need extra scrutiny","Due diligence applies only to PEPs","KYB covers a business and its owners"],"correct":2,"explanation":"Due diligence assesses the risk any customer poses; enhanced due diligence is the extra level for higher-risk customers such as PEPs."},
    {"section":"Know your customer and anti-money laundering","question":"According to the lesson, what is checked against government sanctions lists?","options":["Both customers and payments","Only customers, at onboarding","Only outgoing payments","Only the bank's own staff"],"correct":0,"explanation":"Sanctions screening checks customers and payments against government sanctions lists."},
    {"section":"Monitoring and reporting","question":"Which transfers does this rule flag?","options":["T6 only","T1 and T6","T5 and T6","T4, T5 and T6"],"correct":3,"explanation":"T6 is over 5,000.00. By 10:30 (T4) there are four transfers within an hour, and T5 at 10:45 makes five, so T4 and T5 also break the rapid-transfer limit. T1 is under 5,000.00.","code":"Rule: flag if amount >= 5,000.00\n      OR more than 3 transfers out within 1 hour\nTransfers out from acc-42 today:\n  T1 10:00 4,800.00   T2 10:10 900.00   T3 10:20 900.00\n  T4 10:30   900.00   T5 10:45 900.00   T6 15:00 6,000.00"},
    {"section":"Monitoring and reporting","question":"The analyst's review concludes the activity is suspicious. What is the next step?","options":["Send the customer a copy of the alert","File a suspicious activity report","Raise a chargeback on each transfer","Close the alert, as the review is done"],"correct":1,"explanation":"When activity looks suspicious, the bank files a suspicious activity report with the relevant authority.","code":"Alert AL-3307   rule: rapid transfers\n  10:02  alert created for acc-42\n  10:30  analyst reviews 6 transfers and customer profile\n  11:15  conclusion: activity looks suspicious\n  next step: ?"},
    {"section":"Monitoring and reporting","question":"What belongs in the ad hoc row of this compliance calendar?","options":["A suspicious activity report","A regular regulatory report","A PCI DSS assessment","A sanctions list update"],"correct":0,"explanation":"Regular regulatory reports follow a schedule; a suspicious activity report is filed whenever activity looks suspicious.","code":"Compliance calendar\n  monthly    regulatory report on large cash transactions\n  quarterly  regulatory report on capital\n  annually   regulatory report on the AML programme\n  ad hoc     ?  (whenever activity looks suspicious)"},
    {"section":"Monitoring and reporting","question":"Which transfer is NOT flagged by this rule?","options":["10,000.01","15,000.00","10,000.00","25,000.00"],"correct":2,"explanation":"The operator is \">\" (strictly greater than), so a transfer of exactly 10,000.00 doesn't trigger the alert. Anything above it does.","code":"{\n  \"rule\": \"large_transfer\",\n  \"field\": \"amount\",\n  \"operator\": \">\",\n  \"threshold\": 10000,\n  \"action\": \"alert\"\n}"},
    {"section":"Monitoring and reporting","question":"A monitoring rule has flagged a transfer. What does that flag mean on its own?","options":["The transfer is proven to be money laundering","The activity is unusual and needs reviewing","A suspicious activity report has been filed","The customer's account must be closed"],"correct":1,"explanation":"Monitoring rules flag unusual activity. The bank files a report only when the activity, once looked at, seems suspicious."},
    {"section":"Monitoring and reporting","question":"Which examples does the lesson give of activity that monitoring rules flag?","options":["Card expiry or address changes","Interest postings or fee charges","Logins from the mobile app","Large or rapid transfers"],"correct":3,"explanation":"The lesson says transaction monitoring rules flag unusual activity, such as large or rapid transfers."},
    {"section":"Data protection and audit","question":"Which standard does this log line break?","options":["ISO 20022","KYC rules","PCI DSS","Sanctions screening"],"correct":2,"explanation":"PCI DSS is the security standard for anyone handling card data. Writing full card numbers and security codes into application logs breaks it.","code":"2026-03-04 10:02:11 INFO payment.create\n  card_number=4111111111111111\n  cvv=123\n  amount=59.90 merchant=M-200\n  result=APPROVED"},
    {"section":"Data protection and audit","question":"Which entry fails as an audit trail record?","options":["The 10:09 entry","The 10:01 entry","The 10:05 entry","The 10:12 entry"],"correct":0,"explanation":"Audit trails record who did what and when. The 10:09 entry has no user, so nobody can prove who deleted the note.","code":"10:01  user=ops-1  action=VIEW           acct=55\n10:05  user=ops-2  action=UPDATE_LIMIT   acct=55  1000->5000\n10:09  user=       action=DELETE_NOTE    acct=55\n10:12  user=ops-1  action=EXPORT         acct=55\n10:15  user=ops-3  action=VIEW           acct=55"},
    {"section":"Data protection and audit","question":"Which rules govern this request?","options":["PCI DSS, since it covers all customer data","Sanctions rules, since IDs are screened","None; the bank owns the data it collects","Data privacy laws on how data is used and kept"],"correct":3,"explanation":"Data privacy laws govern how customer information is collected, used and kept. Reusing KYC documents for advertising is a use those laws cover. PCI DSS is specific to card data.","code":"Ticket MKT-91 from the marketing team:\n  \"Please export all customers' KYC ID documents and\n   home addresses so we can target an ad campaign.\"\nData held: passport scans, addresses, dates of birth\nOriginal purpose: identity verification at onboarding"},
    {"section":"Data protection and audit","question":"Which statement about data protection is false?","options":["PCI DSS is the security standard for card data","PCI DSS applies only to banks that issue cards","Privacy laws cover how customer data is kept","Audit trails let actions be reviewed and proven"],"correct":1,"explanation":"PCI DSS applies to anyone handling card data, such as merchants and processors, not just card-issuing banks."},
    {"section":"Data protection and audit","question":"Each audit trail entry should answer which questions?","options":["Who did it, what they did and when","How much, which branch and which product","Which customer, which card and which rate","Why, where and on which device"],"correct":0,"explanation":"The lesson says audit trails record who did what and when, so actions can be reviewed and proven."},
    {"section":"Practical: review synthetic transactions","question":"The reporting threshold is 10,000.00. What pattern is this, and how much went in?","options":["Normal saving, 39,400.00 in total","Structuring, 9,850.00 in total","Structuring, 39,400.00 in total","Rapid in-and-out, 39,400.00 in total"],"correct":2,"explanation":"Four deposits each just under the 10,000.00 threshold is structuring. Together they total 39,400.00, far above the threshold.","code":"Cash deposits, acc-610\n  03-01   9,800.00\n  03-02   9,900.00\n  03-03   9,750.00\n  03-04   9,950.00"},
    {"section":"Practical: review synthetic transactions","question":"Which red flag does this account show?","options":["Structuring under a threshold","Rapid in-and-out movement","A sudden international transfer","Normal salary activity"],"correct":1,"explanation":"25,000.00 arrives and 24,500.00 leaves within 35 minutes, leaving 800.00. Money moving straight in and out is the rapid in-and-out pattern.","code":"acc-702   opening balance 300.00\n  10:00  in    25,000.00  from an unknown sender\n  10:20  out   12,000.00  to account X\n  10:35  out   12,500.00  to account Y\n  10:40  balance 800.00"},
    {"section":"Practical: review synthetic transactions","question":"Whose activity is inconsistent with their profile?","options":["C-1","C-3","C-4","C-2"],"correct":3,"explanation":"A student earning 600 a month receiving 31,000.00 from 14 companies doesn't fit the profile. C-3's large takings match a shop owner's profile.","code":"cust  profile                        money in this month\nC-1   retired teacher, pension 1,200      1,200.00 (pension)\nC-2   student, part-time pay 600         31,000.00 (14 companies)\nC-3   shop owner, takings ~20,000        19,500.00 (card takings)\nC-4   nurse, salary 3,000                 3,000.00 (salary)"},
    {"section":"Practical: review synthetic transactions","question":"Which pattern does today's payment show?","options":["Structuring under a threshold","Rapid in-and-out movement","A sudden large international transfer","Normal activity for this customer"],"correct":2,"explanation":"A one-off 45,000.00 payment abroad to a new payee, from an account that only ever sends small domestic payments, is a sudden large international transfer.","code":"acc-415 outgoing payments, last 12 months\n  average 200.00, all domestic, 3 regular payees\nToday\n  45,000.00 to a first-time payee at a bank overseas\n  set up and sent within 10 minutes"},
    {"section":"Practical: review synthetic transactions","question":"No single deposit crosses the reporting threshold. Why is structuring still investigated?","options":["Splitting looks designed to avoid the report","Deposits under a threshold are illegal on their own","Each deposit breaks the threshold rule","Many small deposits always mean fraud"],"correct":0,"explanation":"Structuring is many deposits just under a reporting threshold. The pattern suggests the amounts were split to stay below it, so it needs investigation."},
    {"section":"Practical: review synthetic transactions","question":"Which is NOT one of the patterns the practical asks you to look for?","options":["Many deposits just under a reporting threshold","Sudden large international transfers","Activity inconsistent with the customer's profile","Regular monthly salary from the same employer"],"correct":3,"explanation":"The practical's patterns are structuring, sudden large international transfers, rapid in-and-out movements and activity inconsistent with the profile. A regular salary is normal behaviour."},
    {"section":"Level 2 exit criteria","question":"A trainee can trace payment flows, investigate failures and reconcile records. Which Level 2 criterion is still missing?","options":["Designing a core banking architecture","Identifying risk and compliance requirements","Building a payment rail from scratch","Running end-of-day batch processing"],"correct":1,"explanation":"Level 2's exit criteria are tracing payment flows, investigating failures, reconciling records, and identifying risk and compliance requirements."},
  ] as SeedQuestion[]).map(retireAt([1,11,13,15,18,20,27,30,31,36,42,43,44,49,50])),
};
