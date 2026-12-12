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
    }
  ]
};
