import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "card-payment-processing",
  "idPrefix": "fin.cards",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "A merchant's $100 sale pays out less than $100. Why?",
      "options": [
        "The card network keeps half",
        "Interchange and other fees are deducted",
        "The customer underpaid",
        "It's a bug"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Online checkout must support extra security. Which two features does the lesson name?",
      "options": [
        "Cheques and cash",
        "ACH and RTGS",
        "3-D Secure and tokenization",
        "Nostro and Vostro"
      ],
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
      "options": [
        "An online payment",
        "A phone payment",
        "A bank transfer",
        "A payment made in person at a terminal"
      ],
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
      "options": [
        "The physical card and chip aren't used, so stolen card details are easier to misuse",
        "Online payments are faster",
        "Merchants are smaller",
        "There's no risk"
      ],
      "correct": 0,
      "explanation": "CNP risk."
    },
    {
      "section": "Card types and channels",
      "question": "What does the EMV chip provide for card-present payments?",
      "options": [
        "Free interest",
        "A larger credit limit",
        "A unique code for each payment, making cloned cards harder to use",
        "Faster settlement"
      ],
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
      "options": [
        "Passes payment details securely from the merchant's checkout to the processor",
        "Approves the payment",
        "Issues the card",
        "Sets interchange"
      ],
      "correct": 0,
      "explanation": "Gateway."
    },
    {
      "section": "The participants",
      "question": "What does a processor do?",
      "options": [
        "Owns the card",
        "Handles the technical processing of transactions",
        "Sets the law",
        "Holds customer deposits"
      ],
      "correct": 1,
      "explanation": "Processor."
    },
    {
      "section": "The participants",
      "question": "Who is the acquirer?",
      "options": [
        "The cardholder's bank",
        "The card network",
        "The merchant's bank, which accepts card payments for the merchant",
        "The central bank"
      ],
      "correct": 2,
      "explanation": "Acquirer."
    },
    {
      "section": "The participants",
      "question": "Who is the issuer?",
      "options": [
        "The cardholder's bank, which approves or declines and bills the cardholder",
        "The merchant's bank",
        "The gateway",
        "The processor"
      ],
      "correct": 0,
      "explanation": "Issuer."
    },
    {
      "section": "The participants",
      "question": "What does the card network do?",
      "options": [
        "Routes messages and sets the rules between acquirers and issuers",
        "Holds the cardholder's account",
        "Ships the goods",
        "Sets the merchant's prices"
      ],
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
      "options": [
        "The issuer checks card, funds and risk, approves or declines, and places a hold",
        "Funds reach the merchant",
        "The merchant ships goods",
        "The network sets rules"
      ],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What is capture?",
      "options": [
        "The issuer declines",
        "The card is cloned",
        "The network settles",
        "The merchant confirms it wants the authorized amount"
      ],
      "correct": 3,
      "explanation": "Capture."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What happens at clearing?",
      "options": [
        "The cardholder logs in",
        "The hold is placed",
        "The merchant is refunded",
        "Transaction details are exchanged through the network so each party knows what's owed"
      ],
      "correct": 3,
      "explanation": "Clearing."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "What happens at settlement?",
      "options": [
        "The issuer approves",
        "Funds move from the issuer through the network to the acquirer, which pays the merchant",
        "The gateway encrypts data",
        "The cardholder disputes"
      ],
      "correct": 1,
      "explanation": "Settlement."
    },
    {
      "section": "Authorization, capture, clearing and settlement",
      "question": "When does the merchant actually receive funds?",
      "options": [
        "At authorization",
        "At capture",
        "Before the purchase",
        "After clearing and settlement"
      ],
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
      "options": [
        "A fee the customer pays the merchant",
        "Interest on deposits",
        "A fee paid by the acquirer to the issuer on each transaction, set by the card network",
        "A currency conversion"
      ],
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
      "options": [
        "Increases the credit limit",
        "Settles payments faster",
        "Replaces the real card number with a token that's useless if stolen",
        "Converts currencies"
      ],
      "correct": 2,
      "explanation": "Tokenization."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "What does 3-D Secure add?",
      "options": [
        "An extra check with the issuer for online payments",
        "A chip in the card",
        "Free shipping",
        "Faster settlement"
      ],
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
      "options": [
        "To raise prices",
        "To skip authorization",
        "So the real card number isn't stored or exposed in the wallet",
        "To avoid the network"
      ],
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
      "options": [
        "A merchant refund",
        "A fee",
        "The issuer reversing an upheld dispute through the network",
        "A new card"
      ],
      "correct": 2,
      "explanation": "Chargeback."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "Can a merchant respond to a chargeback?",
      "options": [
        "No, never",
        "Yes, with evidence under the network's rules",
        "Only by phone",
        "Only with cash"
      ],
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
      "options": [
        "Only merchant and customer",
        "Only the bank",
        "Only the network",
        "Cardholder, merchant, gateway, processor, acquirer, network and issuer"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: simulate a card payment",
      "question": "What do you record for each step of the simulation?",
      "options": [
        "Only the time",
        "The weather",
        "Nothing",
        "The message sent, the response and the effect on the cardholder's available balance"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: simulate a card payment",
      "question": "After the main payment, what do you add to the simulation?",
      "options": [
        "A mortgage",
        "A refund and a chargeback, showing how each flows back",
        "A new merchant",
        "Nothing"
      ],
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
      "options": [
        "Interchange (via the acquirer) and the acquirer and processor fees",
        "Only the customer's tip",
        "Only taxes",
        "FX spreads only"
      ],
      "correct": 0,
      "explanation": "Merchant costs."
    },
    {
      "section": "Refunds, disputes and chargebacks",
      "question": "A customer says they never received the goods. What path might follow if the merchant won't refund?",
      "options": [
        "A wire transfer",
        "An RTGS payment",
        "A new account",
        "A dispute with the issuer and possibly a chargeback"
      ],
      "correct": 3,
      "explanation": "Dispute path."
    },
    {
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "If a merchant's database of tokens is stolen, what is the impact on card numbers?",
      "options": [
        "Lower, because tokens aren't the real card numbers",
        "Total exposure",
        "Cards are automatically cancelled",
        "No security difference"
      ],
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
      "options": [
        "How a chargeback flows through issuer, network and acquirer",
        "How to delete the purchase",
        "How to change interest",
        "Nothing"
      ],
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
    }
  ]
};
