import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "card-payment-processing",
  "idPrefix": "fin.cards",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "A merchant's $100 sale pays out less than $100. Why?",
      "options": ["The card network keeps half of the amount", "Interchange and other fees are deducted", "The customer underpaid at the checkout", "It's a bug in the merchant's systems"],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Online checkout must support extra security. Which two features does the lesson name?",
      "options": ["Cheques and cash on delivery", "ACH and RTGS bank transfers", "3-D Secure and tokenization", "Nostro and Vostro accounts"],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "Card types and channels",
      "question": "Which card spends from a bank account?",
      "options": [
        "Credit card",
        "Debit card",
        "Prepaid card",
        "Store card"
      ],
      "correct": 1,
      "explanation": "Debit."
    },
    {
      "section": "Card types and channels",
      "question": "What is a card-present payment?",
      "options": ["An online payment made on a website", "A payment taken over the phone", "A bank transfer from the customer", "A payment made in person at a terminal"],
      "correct": 3,
      "explanation": "Card-present."
    },
    {
      "section": "Card types and channels",
      "question": "What is a card-not-present payment?",
      "options": [
        "A chip-and-PIN payment at a shop",
        "An ATM withdrawal",
        "A payment made online or by phone",
        "A cash deposit"
      ],
      "correct": 2,
      "explanation": "CNP."
    },
    {
      "section": "Card types and channels",
      "question": "Why is fraud risk higher for card-not-present payments?",
      "options": ["No card or chip, so stolen details are easier to use", "Online payments are processed faster", "Online merchants are usually smaller", "There's no extra risk for online payments"],
      "correct": 0,
      "explanation": "CNP risk."
    },
    {
      "section": "Card types and channels",
      "question": "What does the EMV chip provide for card-present payments?",
      "options": ["Free interest on the card's outstanding balance", "A larger credit limit on the customer's card", "A one-time code per payment, defeating clones", "Faster settlement of funds to the merchant"],
      "correct": 2,
      "explanation": "EMV."
    },
    {
      "section": "The participants",
      "question": "Who is the merchant?",
      "options": [
        "The customer's bank",
        "The card network",
        "The regulator",
        "The business being paid"
      ],
      "correct": 3,
      "explanation": "Merchant."
    },
    {
      "section": "The participants",
      "question": "What does a gateway do?",
      "options": ["Securely passes checkout details to the processor", "Approves the payment for the issuer", "Issues the card to the customer", "Sets the interchange fees for the card"],
      "correct": 0,
      "explanation": "Gateway."
    },
    {
      "section": "The participants",
      "question": "What does a processor do?",
      "options": ["Owns the card and the customer's account", "Handles the technical processing of transactions", "Sets the law for card payments", "Holds customer deposits for the issuer"],
      "correct": 1,
      "explanation": "Processor."
    },
    {
      "section": "The participants",
      "question": "Who is the acquirer?",
      "options": ["The cardholder's bank, which issued the card", "The card network that routes the message", "The merchant's bank, accepting card payments", "The central bank that settles the payment"],
      "correct": 2,
      "explanation": "Acquirer."
    },
    {
      "section": "The participants",
      "question": "Who is the issuer?",
      "options": ["The cardholder's bank: approves, declines, bills", "The merchant's bank, which accepts payments", "The gateway at the merchant's checkout", "The processor that handles transactions"],
      "correct": 0,
      "explanation": "Issuer."
    },
    {
      "section": "The participants",
      "question": "What does the card network do?",
      "options": ["Routes messages and sets rules between banks", "Holds the cardholder's account and balance", "Ships the goods to the cardholder", "Sets the merchant's prices for goods"],
      "correct": 0,
      "explanation": "Network."
    },
    {
      "section": "The participants",
      "question": "Which participant decides whether to approve a card payment?",
      "options": [
        "The merchant",
        "The issuer",
        "The gateway",
        "The acquirer"
      ],
      "correct": 1,
      "explanation": "Decision."
    },
    {
      "section": "The participants",
      "question": "Visa and Mastercard are examples of what?",
      "options": [
        "Issuers",
        "Acquirers",
        "Gateways",
        "Card networks"
      ],
      "correct": 3,
      "explanation": "Networks."
    },
    {
      "section": "The participants",
      "question": "Acquirer vs issuer: which serves the merchant?",
      "options": [
        "The issuer",
        "Both",
        "The acquirer",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Sides."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What happens at authorization?",
      "options": ["The issuer checks, approves or declines, and holds", "Funds reach the merchant's bank account", "The merchant ships the goods to the customer", "The card network sets new rules"],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What is capture?",
      "options": ["The issuer declines the payment", "The card is cloned by fraudsters", "The card network settles the funds", "The merchant confirms the authorized amount"],
      "correct": 3,
      "explanation": "Capture."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What happens at clearing?",
      "options": ["The cardholder logs in to their online bank", "The hold is placed on the card's balance", "The merchant refunds the customer in full", "Details are exchanged so each party knows its dues"],
      "correct": 3,
      "explanation": "Clearing."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What happens at settlement?",
      "options": ["The issuer approves the authorization request", "Funds flow issuer → network → acquirer → merchant", "The gateway encrypts the card data in transit", "The cardholder raises a dispute with the bank"],
      "correct": 1,
      "explanation": "Settlement."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "When does the merchant actually receive funds?",
      "options": ["At authorization, when it's approved", "At capture, when it's confirmed", "Before the purchase is completed", "After clearing and settlement"],
      "correct": 3,
      "explanation": "Funds timing."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "A hotel authorizes $500 at check-in but captures $420 at checkout. What does the customer pay?",
      "options": [
        "$420",
        "$500",
        "$920",
        "$80"
      ],
      "correct": 0,
      "explanation": "Capture amount."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "Put in order: settlement, authorization, clearing, capture.",
      "options": [
        "Capture, authorization, settlement, clearing",
        "Clearing, settlement, capture, authorization",
        "Settlement, clearing, capture, authorization",
        "Authorization, capture, clearing, settlement"
      ],
      "correct": 3,
      "explanation": "Order."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "An authorization is never captured. What eventually happens to the hold?",
      "options": [
        "It posts automatically forever",
        "It becomes a chargeback",
        "It expires and is released",
        "The card is cancelled"
      ],
      "correct": 2,
      "explanation": "Hold expiry."
    },
    {
      "section": "Fees and interchange",
      "question": "What is interchange?",
      "options": ["A fee the customer pays the merchant", "Interest earned on card deposits", "A per-transaction fee from acquirer to issuer", "A currency conversion on the purchase"],
      "correct": 2,
      "explanation": "Interchange."
    },
    {
      "section": "Fees and interchange",
      "question": "Who sets interchange rates?",
      "options": [
        "The merchant",
        "The customer",
        "The gateway",
        "The card network"
      ],
      "correct": 3,
      "explanation": "Set by network."
    },
    {
      "section": "Fees and interchange",
      "question": "Who pays fees to the acquirer and processor?",
      "options": [
        "The cardholder",
        "The issuer",
        "The merchant",
        "The central bank"
      ],
      "correct": 2,
      "explanation": "Merchant fees."
    },
    {
      "section": "Fees and interchange",
      "question": "Interchange flows from whom to whom?",
      "options": [
        "From the issuer to the acquirer",
        "From the customer to the network",
        "From the acquirer to the issuer",
        "From the merchant to the customer"
      ],
      "correct": 2,
      "explanation": "Direction."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "What does tokenization do?",
      "options": ["Increases the credit limit on the customer's card", "Settles payments faster between the banks", "Swaps the card number for a token that's useless if stolen", "Converts currencies on foreign purchases automatically"],
      "correct": 2,
      "explanation": "Tokenization."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "What does 3-D Secure add?",
      "options": ["An extra issuer check for online payments", "A chip embedded in the card", "Free shipping for online orders", "Faster settlement to the merchant"],
      "correct": 0,
      "explanation": "3DS."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "A customer approves an online purchase in their banking app. Which mechanism is this?",
      "options": [
        "Interchange",
        "Net settlement",
        "3-D Secure",
        "Capture"
      ],
      "correct": 2,
      "explanation": "3DS."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "Why do digital wallets use tokens?",
      "options": ["To raise prices for wallet payments", "To skip authorization with the issuer", "So the real card number isn't exposed", "To avoid the card network entirely"],
      "correct": 2,
      "explanation": "Wallet tokens."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "Which security feature protects card-present payments against cloned magnetic stripes?",
      "options": [
        "3-D Secure",
        "EMV chip",
        "Interchange",
        "Capture"
      ],
      "correct": 1,
      "explanation": "EMV."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "Who initiates a refund?",
      "options": [
        "The issuer",
        "The card network",
        "The merchant",
        "The regulator"
      ],
      "correct": 2,
      "explanation": "Refund."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "Where does a cardholder raise a dispute?",
      "options": [
        "With the gateway",
        "With their issuer",
        "With the central bank",
        "With the processor"
      ],
      "correct": 1,
      "explanation": "Dispute."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "What is a chargeback?",
      "options": ["A refund given by the merchant", "A fee charged to the cardholder", "The issuer reversing an upheld dispute", "A replacement card for the customer"],
      "correct": 2,
      "explanation": "Chargeback."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "Can a merchant respond to a chargeback?",
      "options": ["No, never — the chargeback is final", "Yes, with evidence under the network's rules", "Only by calling the issuer by phone", "Only by paying the amount in cash"],
      "correct": 1,
      "explanation": "Representment."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "Refund vs chargeback: which is started by the merchant?",
      "options": [
        "Chargeback",
        "Refund",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Distinction."
    },
    {
      "section": "Practical: simulate a card payment",
      "question": "Which participants does the card payment simulation include?",
      "options": ["Only the merchant and the customer at checkout", "Only the cardholder's bank and its systems", "Only the card network that routes the messages", "Cardholder, merchant, gateway, processor, banks, network"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: simulate a card payment",
      "question": "What do you record for each step of the simulation?",
      "options": ["Only the time each step happened", "The weather when the payment was made", "Nothing — the simulation runs by itself", "The message, the response and the balance effect"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: simulate a card payment",
      "question": "After the main payment, what do you add to the simulation?",
      "options": ["A mortgage application for the cardholder", "A refund and a chargeback, showing each flow back", "A new merchant with a different acquirer", "Nothing more — the simulation is complete"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Card types and channels",
      "question": "Which card type is NOT linked to a credit limit or bank account balance but to a preloaded amount?",
      "options": [
        "Credit",
        "Debit",
        "Prepaid",
        "Corporate credit"
      ],
      "correct": 2,
      "explanation": "Prepaid."
    },
    {
      "section": "The participants",
      "question": "Which participant bills the cardholder for a credit card purchase?",
      "options": [
        "The acquirer",
        "The merchant",
        "The gateway",
        "The issuer"
      ],
      "correct": 3,
      "explanation": "Billing."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "After authorization, which balance changes for a debit card customer?",
      "options": [
        "Available balance (hold)",
        "Ledger balance immediately",
        "Credit limit",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Hold."
    },
    {
      "section": "Fees and interchange",
      "question": "Which two kinds of charges reduce what the merchant receives from a card sale?",
      "options": ["Interchange, plus acquirer and processor fees", "Only the customer's tip at checkout", "Only the sales taxes on the purchase", "Only FX spreads on foreign cards"],
      "correct": 0,
      "explanation": "Merchant costs."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "A customer says they never received the goods. What path might follow if the merchant won't refund?",
      "options": ["A wire transfer from the merchant to the customer", "An RTGS payment sent to the customer's bank", "A new account opened at the issuing bank", "A dispute with the issuer, maybe a chargeback"],
      "correct": 3,
      "explanation": "Dispute path."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "If a merchant's database of tokens is stolen, what is the impact on card numbers?",
      "options": ["Lower — tokens aren't the real card numbers", "Total exposure of every card number", "The cards are cancelled automatically", "There's no security difference at all"],
      "correct": 0,
      "explanation": "Tokenization value."
    },
    {
      "section": "The participants",
      "question": "Which participant sits between merchant checkout and processor to protect card data in transit?",
      "options": [
        "The issuer",
        "The network",
        "The cardholder",
        "The gateway"
      ],
      "correct": 3,
      "explanation": "Gateway."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer disputes a purchase. What should you know to support them?",
      "options": ["How chargebacks flow through the parties", "How to delete the purchase from records", "How to change the card's interest rate", "Nothing — disputes resolve themselves"],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "Does capture move money to the merchant?",
      "options": [
        "Yes, immediately",
        "Only for credit cards",
        "Only online",
        "No, settlement does"
      ],
      "correct": 3,
      "explanation": "Capture vs settlement."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"How much is the merchant paid for this sale?","options":["$97.50","$98.20","$97.80","$100.00"],"correct":0,"explanation":"The merchant receives the sale less interchange and the acquirer and processor fees: 100.00 - 1.80 - 0.40 - 0.30 = $97.50.","code":"Merchant statement line\n  Sale (card)                          $100.00\n  Interchange (acquirer -> issuer)      $1.80\n  Acquirer fee                          $0.40\n  Processor fee                         $0.30\n  Net paid to merchant                  ???"},
    {"section":"Why should you know this?","question":"According to the lesson, why does a card payment involve more cost and rules than people expect?","options":["The cardholder pays a fee to every bank in the chain","Only the card network takes a fee, but it is very large","Several parties are involved, and each takes a fee and has rules","Each card payment is settled gross in central bank money"],"correct":2,"explanation":"Card payments involve more parties than most people realise, and each takes a fee and has its own rules."},
    {"section":"Card types and channels","question":"Which card type is X, Y and Z?","options":["X debit, Y prepaid, Z credit","X prepaid, Y debit, Z credit","X prepaid, Y credit, Z debit","X credit, Y debit, Z prepaid"],"correct":1,"explanation":"Prepaid cards spend a preloaded balance, debit cards spend from a bank account and credit cards spend against a credit limit.","code":"Card   Spends against                  Example use\nX      a preloaded balance of $50      gift card for a teenager\nY      the holder's bank account       daily shopping\nZ      a $2,000 credit limit           paid off monthly\nHolder: same customer for all three"},
    {"section":"Card types and channels","question":"Which of these payments are card-not-present?","options":["T1 and T4, because the chip is used","T2 only, because it is online","T3 only, because it needs a person","T2 and T3, online and by phone"],"correct":3,"explanation":"Card-not-present payments happen online or by phone (T2, T3). Payments in person at a terminal (T1, T4) are card-present.","code":"Payments on one card today\n  T1  chip and PIN at a supermarket terminal\n  T2  order placed on a retailer's website\n  T3  card details read out to an agent by phone\n  T4  card inserted at a cafe's terminal"},
    {"section":"Card types and channels","question":"A merchant adds 3-D Secure to its website but not to its shop terminals. Why does this fit the lesson?","options":["Shop terminals are card-not-present, so they need no extra checks","3-D Secure only works with prepaid cards, which shops don't take","Online is card-not-present, with higher fraud risk; shops use the chip","3-D Secure replaces interchange, which only online merchants pay"],"correct":2,"explanation":"Card-not-present payments carry higher fraud risk, so extra checks like 3-D Secure are used online. In-person payments often use the EMV chip."},
    {"section":"Card types and channels","question":"What happens to the third purchase on this prepaid card?","options":["Declined, since only $8.85 of the balance is left","Approved, since prepaid cards have a credit limit","Approved, leaving a balance of -$3.15","Declined, since only $3.15 of the balance is left"],"correct":0,"explanation":"A prepaid card spends a preloaded balance: 50.00 - 18.40 - 22.75 = $8.85 left, which is less than $12.00, so the issuer declines.","code":"Prepaid card\n  Loaded balance                 $50.00\n  Purchase 1  bookshop          -$18.40\n  Purchase 2  cinema            -$22.75\n  Purchase 3  restaurant        $12.00  (requested)"},
    {"section":"Card types and channels","question":"The issuer checks funds at authorization. What happens to this credit card purchase?","options":["Approved, since $400 is below the $2,000 limit","Approved, and the limit rises to $2,050","Declined, since credit cards spend a bank balance","Declined, since only $350 of the limit is left"],"correct":3,"explanation":"A credit card spends against a credit limit: 2,000 - 1,650 = $350 available, which is less than $400, so the issuer declines.","code":"Credit card account\n  Credit limit             $2,000\n  Already spent            $1,650\n  Pending holds            none\n  New purchase requested   $400"},
    {"section":"The participants","question":"Which mapping of X, Y, Z and W is right?","options":["X processor, Y gateway, Z acquirer, W issuer","X gateway, Y processor, Z acquirer, W issuer","X gateway, Y processor, Z issuer, W acquirer","X gateway, Y acquirer, Z processor, W issuer"],"correct":1,"explanation":"The gateway passes details from checkout to the processor, which handles technical processing for the acquirer (the merchant's bank). The network routes to the issuer (the cardholder's bank).","code":"Online purchase message trail\n  1. Checkout page  -> [X]       card details passed securely\n  2. [X]            -> [Y]       transaction for technical processing\n  3. [Y] for [Z]    -> Visa      authorization request\n  4. Visa           -> [W]       approve or decline?\n  Z is the merchant's bank; W is the cardholder's bank"},
    {"section":"The participants","question":"Which row of this team wiki page is wrong?","options":["Gateway","Acquirer","Network","Processor"],"correct":0,"explanation":"The gateway passes payment details securely from the checkout to the processor. Approving or declining is the issuer's job.","code":"Role        What it does\nAcquirer    the merchant's bank; accepts card payments for it\nIssuer      the cardholder's bank; approves or declines, bills\nNetwork     routes messages; sets rules between the banks\nGateway     approves or declines the cardholder's payment\nProcessor   handles the technical processing of transactions"},
    {"section":"The participants","question":"A shop wants to start accepting card payments. Which participant accepts card payments on its behalf?","options":["The issuer, which is the cardholder's own bank","The card network, which sets the rules","The acquirer, which is the merchant's bank","The gateway, which approves each payment"],"correct":2,"explanation":"The acquirer is the merchant's bank, which accepts card payments for the merchant."},
    {"section":"The participants","question":"Which participant made the decision in this log?","options":["The card network, which routed the request","The issuer, which checked the cardholder's funds","The processor, which formatted the request","The gateway, which forwarded the details"],"correct":1,"explanation":"At authorization the issuer, the cardholder's bank, checks the card, funds and risk and approves or declines. The others only pass the request along.","code":"auth  card ****4242   $250.00   merchant: TechMart\n  gateway    : details forwarded to processor\n  processor  : request formatted and sent on\n  network    : routed to card's bank\n  card's bank: DECLINED - insufficient funds"},
    {"section":"The participants","question":"Besides routing messages, what does a card network such as Visa or Mastercard do?","options":["Holds the cardholder's account and bills them","Accepts card payments as the merchant's bank","Passes card details from checkout to processor","Sets the rules between acquirers and issuers"],"correct":3,"explanation":"The card network routes messages and sets the rules between acquirers and issuers."},
    {"section":"The participants","question":"Which statement about the participants is false?","options":["The issuer approves or declines and bills the cardholder","The processor handles the technical processing","The acquirer is the cardholder's bank and bills them","The merchant is the business that is being paid"],"correct":2,"explanation":"The acquirer is the merchant's bank. The cardholder's bank, which bills the cardholder, is the issuer."},
    {"section":"Authorization, capture, clearing and settlement","question":"Which stage is missing between the second and third lines?","options":["Clearing, where the details go through the network","Authorization, where the issuer places the hold","Capture, where the merchant confirms the amount","Settlement, where the acquirer pays the merchant"],"correct":0,"explanation":"The order is authorization, capture, clearing, settlement. Clearing exchanges transaction details through the network so each party knows what's owed, before settlement moves the funds.","code":"Card payment of $80\n  Day 1 10:00  issuer checks card, funds, risk; approves; places hold\n  Day 1 18:00  merchant confirms it wants the $80\n  Day 3        funds move issuer -> network -> acquirer -> merchant\nMerchant asks: \"why did it take until Day 3?\""},
    {"section":"Authorization, capture, clearing and settlement","question":"The merchant thinks this payment is already in its account. What is the real position?","options":["The money is in the merchant's account, as authorization moves it","The money is with the acquirer and is paid out at capture","The cardholder has been billed, so the money is with the network","The issuer holds the funds; money comes after clearing and settlement"],"correct":3,"explanation":"Authorization means the issuer approved and placed a hold; it doesn't mean the merchant has the money. The funds arrive after capture, clearing and settlement.","code":"Merchant dashboard\n  Order     #5512\n  Amount    $64.00\n  Status    AUTHORIZED\n  Captured  no\n  Settled   no"},
    {"section":"Authorization, capture, clearing and settlement","question":"What is the cardholder's available balance right after step 1?","options":["$600, since nothing moves until settlement","$500, since the hold reduces it","$400, since auth and capture both reduce it","$700, since the hold is credited back"],"correct":1,"explanation":"At authorization the issuer places a hold, which reduces the cardholder's available balance by $100 straight away, even though settlement comes later.","code":"Cardholder available balance: $600\n  Step 1  authorization $100 approved, hold placed\n  Step 2  merchant captures $100\n  Step 3  clearing through the network\n  Step 4  settlement to the acquirer"},
    {"section":"Authorization, capture, clearing and settlement","question":"In which order do these stages happen?","options":["B, C, A, D","C, B, A, D","B, C, D, A","B, A, C, D"],"correct":0,"explanation":"Authorization (B), capture (C), clearing (A), then settlement (D).","code":"Stage A: transaction details exchanged through the network\nStage B: issuer checks the card, funds and risk\nStage C: merchant confirms it wants the authorized amount\nStage D: funds move to the acquirer, which pays the merchant\nTask: put the stages in time order"},
    {"section":"Authorization, capture, clearing and settlement","question":"What does the issuer check at authorization?","options":["The merchant's prices, stock and fees","The interchange rate set for the sale","The card, the available funds and the risk","The acquirer's evidence for the payment"],"correct":2,"explanation":"At authorization the issuer checks the card, funds and risk, approves or declines, and places a hold."},
    {"section":"Authorization, capture, clearing and settlement","question":"Which statement about the four stages is false?","options":["The issuer places a hold when it approves at authorization","Capture moves the funds to the merchant's account","Clearing lets each party know what is owed","At settlement the acquirer pays the merchant"],"correct":1,"explanation":"Capture is only the merchant confirming it wants the authorized amount. Funds move at settlement, from the issuer through the network to the acquirer, which pays the merchant."},
    {"section":"Authorization, capture, clearing and settlement","question":"How much goes on to clearing and settlement for these sales?","options":["$140","$100","$125","$115"],"correct":3,"explanation":"Capture is the merchant confirming the amount it wants, so only the captured sales go on: 40 + 60 + 15 = $115. S2 was authorized but never captured.","code":"Sale   Authorized   Captured by merchant\nS1     $40          yes\nS2     $25          no (order cancelled)\nS3     $60          yes\nS4     $15          yes"},
    {"section":"Fees and interchange","question":"Which flow is right for the $3.00 interchange on this sale?","options":["Paid by the issuer to the acquirer","Paid by the cardholder to the issuer","Paid by the acquirer to the issuer","Paid by the merchant to the network"],"correct":2,"explanation":"Interchange is a fee paid by the acquirer to the issuer on each transaction, set by the card network.","code":"$200.00 card sale at a shop\n  Interchange       $3.00\n  Acquirer fee      $0.80\n  Processor fee     $0.40\n  Rates set by      the card network"},
    {"section":"Fees and interchange","question":"How much does the merchant receive from this $80 sale?","options":["$78.20","$78.80","$78.40","$79.80"],"correct":0,"explanation":"Interchange 1.5% of 80 = 1.20 and the acquirer fee 0.5% = 0.40, plus the 0.20 processor fee: 80.00 - 1.20 - 0.40 - 0.20 = $78.20.","code":"Sale amount          $80.00\nInterchange          1.5% of the sale\nAcquirer fee         0.5% of the sale\nProcessor fee        $0.20 per transaction\nNet to merchant      ???"},
    {"section":"Fees and interchange","question":"What is the merchant paid for this month?","options":["$10,000","$9,840","$9,940","$9,780"],"correct":3,"explanation":"Interchange is 1.6% of 10,000 = 160 and the other fees 0.6% = 60, so the merchant receives 10,000 - 160 - 60 = $9,780.","code":"Monthly summary\n  Card sales           250 x $40 = $10,000\n  Interchange          1.6% of sales\n  Acquirer and processor fees   0.6% of sales\n  Net to merchant      ???"},
    {"section":"Fees and interchange","question":"A merchant asks its acquirer to set interchange to zero. Why can't the acquirer just do that?","options":["Interchange is set by the issuer and paid to the merchant","The card network sets it, and the acquirer pays it to the issuer","Interchange is a tax set by the central bank on each sale","The processor sets it, and the merchant pays it to the gateway"],"correct":1,"explanation":"Interchange is set by the card network and paid by the acquirer to the issuer, so it isn't the acquirer's to waive."},
    {"section":"Fees and interchange","question":"Besides the interchange that reaches the issuer, which fees does the lesson say the merchant pays?","options":["Fees to its acquirer and its processor","Fees to the cardholder and the issuer","Fees to the central bank and the network","Fees to the gateway's customers"],"correct":0,"explanation":"The merchant also pays fees to its acquirer and processor, so together with interchange it receives less than the full sale amount."},
    {"section":"Security: tokenization, EMV and 3-D Secure","question":"This table is stolen in a breach. Which row is the real risk?","options":["1001, because its card expires first","1003, because its card expires last","1002, because it holds a real card number","None, as tokens and card numbers are safe"],"correct":2,"explanation":"Tokenization replaces the real card number with a token that's useless if stolen. Row 1002 holds a real card number instead of a token.","code":"customer_id   card_ref              expiry\n1001          tok_9f3a7c21e8b4      08/28\n1002          4111 1111 1111 1111   11/27\n1003          tok_51b0d2aa93f7      02/29\n1004          tok_c7e2019b4d66      05/28"},
    {"section":"Security: tokenization, EMV and 3-D Secure","question":"Which feature meets each requirement?","options":["R1 3-D Secure, R2 tokenization, R3 EMV chip","R1 tokenization, R2 3-D Secure, R3 EMV chip","R1 tokenization, R2 EMV chip, R3 3-D Secure","R1 EMV chip, R2 3-D Secure, R3 tokenization"],"correct":1,"explanation":"Tokenization replaces the card number with a token, 3-D Secure adds an issuer check online, and EMV chips make cloned cards much harder to use in person.","code":"Security requirements\n  R1  online store must not keep real card numbers\n  R2  online payments need an extra check with the issuer\n  R3  in-store payments must make cloned cards hard to use\nPick one feature per requirement"},
    {"section":"Security: tokenization, EMV and 3-D Secure","question":"Which mechanism do lines 2 to 4 of this checkout log show?","options":["Tokenization","EMV chip","Interchange","3-D Secure"],"correct":3,"explanation":"3-D Secure adds an extra check with the issuer for online payments, such as a one-time code or an app approval.","code":"12:01:10  card details entered on website (card-not-present)\n12:01:11  issuer asks for an extra check\n12:01:11  one-time code sent to cardholder's phone\n12:01:40  code entered correctly\n12:01:41  authorization approved"},
    {"section":"Security: tokenization, EMV and 3-D Secure","question":"A fraudster copies card data onto a cloned card and tries it at a chip terminal. Why is the lesson confident this is hard?","options":["3-D Secure sends the cardholder a one-time code at the terminal","Tokenization makes the card number on the clone useless","The real EMV chip makes a unique code for each in-person payment","Interchange is charged twice, so the issuer spots the clone"],"correct":2,"explanation":"EMV chips create a unique code for each card-present payment, which a cloned card can't reproduce, making clones much harder to use."},
    {"section":"Security: tokenization, EMV and 3-D Secure","question":"Which statement about card security is false?","options":["3-D Secure mainly protects chip payments in shops","A token is useless to a thief who steals it","EMV chips make cloned cards much harder to use","3-D Secure can ask for an app approval online"],"correct":0,"explanation":"3-D Secure adds an extra issuer check for online payments. Card-present payments in shops rely on the EMV chip."},
    {"section":"Refunds, disputes and chargebacks","question":"Which participant fills both ??? gaps in this case?","options":["The merchant's acquirer","The card network","The payment gateway","The cardholder's issuer"],"correct":3,"explanation":"The cardholder raises a dispute with their issuer, and if it is upheld the issuer reverses the payment through the network as a chargeback.","code":"Jun 2   customer buys headphones online, $120\nJun 9   item never arrived; merchant refuses a refund\nJun 10  customer raises a dispute with ???\nJun 20  dispute upheld; ??? reverses it via the network\nJun 25  merchant submits tracking evidence"},
    {"section":"Refunds, disputes and chargebacks","question":"How should events E1 and E2 be labelled?","options":["E1 chargeback, E2 refund","E1 refund, E2 chargeback","E1 refund, E2 refund","E1 chargeback, E2 chargeback"],"correct":1,"explanation":"A refund is started by the merchant (E1). A dispute upheld by the issuer and reversed through the network is a chargeback (E2).","code":"E1  customer returns a shirt to the shop;\n    the shop sends $30 back to the card\nE2  cardholder tells their bank a $75 charge is wrong;\n    the bank upholds it and reverses the payment\n    through the network"},
    {"section":"Refunds, disputes and chargebacks","question":"Under whose rules does a merchant respond to a chargeback with evidence?","options":["The card network's rules","The issuer's own internal rules","The acquirer's merchant contract","The gateway's security policy"],"correct":0,"explanation":"The merchant can respond to a chargeback with evidence under the network's rules."},
    {"section":"Refunds, disputes and chargebacks","question":"What is the cardholder's available balance after the refund?","options":["$465","$600","$535","$500"],"correct":2,"explanation":"A refund returns money from the merchant to the card, so $35 comes back: 500 + 35 = $535.","code":"Cardholder available balance            $600\nPurchase of $100, authorized and settled  -> $500\nCustomer returns one item\nMerchant refunds $35 to the card          -> ???\nNo other activity on the card"},
    {"section":"Refunds, disputes and chargebacks","question":"A customer returns a faulty item and the merchant agrees to give the money back. Which route fits?","options":["A chargeback started by the merchant through its acquirer","A refund started by the merchant; no dispute is needed","A dispute the merchant raises with the cardholder's issuer","A chargeback, since every return goes through the network"],"correct":1,"explanation":"A refund is initiated by the merchant to return money. Disputes and chargebacks are for when the cardholder goes to their issuer."},
    {"section":"Refunds, disputes and chargebacks","question":"Which statement about refunds, disputes and chargebacks is false?","options":["A dispute is raised by the cardholder with their issuer","The merchant can respond to a chargeback with evidence","An upheld dispute is reversed through the network","A chargeback is started by the merchant to return money"],"correct":3,"explanation":"The merchant starts a refund. A chargeback is the issuer reversing the payment through the network after upholding a cardholder's dispute."},
    {"section":"Practical: simulate a card payment","question":"Which step of this simulation records the wrong effect?","options":["Step 2, the gateway should approve the payment","Step 3, the processor should come before the gateway","Step 5, the hold should cut available balance to $400","Step 4, the request should go to the acquirer instead"],"correct":2,"explanation":"When the issuer approves it places a hold, which reduces the cardholder's available balance from $500 to $400 at step 5.","code":"Step  From -> To             Message               Available\n1     Cardholder -> Merchant card presented        $500\n2     Merchant -> Gateway    payment details       $500\n3     Gateway -> Processor   payment details       $500\n4     Network -> Issuer      authorization request $500\n5     Issuer -> Network      approved, hold $100   $500"},
    {"section":"Practical: simulate a card payment","question":"In which order does a chargeback flow?","options":["b, d, a, c","d, b, a, c","b, a, d, c","b, d, c, a"],"correct":0,"explanation":"The cardholder disputes with the issuer (b), the issuer upholds it (d), reverses it through the network as a chargeback (a), and the merchant can respond with evidence (c).","code":"a. Issuer reverses the payment through the network\nb. Cardholder raises a dispute with the issuer\nc. Merchant responds with evidence under network rules\nd. Issuer upholds the dispute\nTask: put the chargeback steps in order"},
    {"section":"Practical: simulate a card payment","question":"In the simulation, which participant first receives the card details from the merchant's online checkout?","options":["The acquirer","The issuer","The card network","The gateway"],"correct":3,"explanation":"The gateway passes payment details securely from the merchant's checkout to the processor.","code":"Simulated $100 online payment\n  Cardholder -> Merchant checkout     card details entered\n  Merchant checkout -> ???            details passed securely\n  ??? -> Processor                    details for processing\n  Processor -> Network -> Issuer      authorization request"},
    {"section":"Practical: simulate a card payment","question":"In the $100 simulation, at which stage do funds actually reach the merchant's bank?","options":["Authorization, when the issuer approves","Settlement, from issuer through network","Capture, when the merchant confirms","Clearing, when the details are exchanged"],"correct":1,"explanation":"At settlement funds move from the issuer through the network to the acquirer, the merchant's bank, which pays the merchant."},
  ] as SeedQuestion[]).map(retireAt([5,6,8,16,24,28,32,38,39,40,41,43,44,49,50])),
};
