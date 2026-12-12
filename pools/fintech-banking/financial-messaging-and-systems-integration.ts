import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-messaging-and-systems-integration",
  "idPrefix": "fin.messaging",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why do financial integrations fail?",
      "options": ["Messages never fail in practice", "Only end users cause integration failures", "Integrations don't exist between banks", "Messages are malformed, mapped wrongly or lost"],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A payment provider's webhook arrives twice. What should your handler do?",
      "options": [
        "Process it once",
        "Process it twice",
        "Ignore all webhooks",
        "Delete the account"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "How do you trace one payment across three systems?",
      "options": [
        "With a correlation ID",
        "By guessing timestamps",
        "By amount only",
        "You can't"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Message standards",
      "question": "Which standard carries card transaction messages like authorizations and reversals?",
      "options": [
        "ISO 20022",
        "SWIFT MT",
        "JSON Schema",
        "ISO 8583"
      ],
      "correct": 3,
      "explanation": "ISO 8583."
    },
    {
      "section": "Message standards",
      "question": "Which is the modern, data-rich XML-based standard for payments?",
      "options": [
        "ISO 8583",
        "SWIFT MT",
        "ISO 20022",
        "CSV"
      ],
      "correct": 2,
      "explanation": "ISO 20022."
    },
    {
      "section": "Message standards",
      "question": "What are SWIFT MT messages?",
      "options": ["Card authorization messages", "Older SWIFT types for cross-border payments", "Mobile wallet payment tokens", "ACH batch files for local payments"],
      "correct": 1,
      "explanation": "MT."
    },
    {
      "section": "Message standards",
      "question": "What are SWIFT MX messages?",
      "options": ["Card authorization messages", "Older SWIFT formats, now retired", "Bank statements sent as PDFs", "SWIFT's ISO 20022 messages, replacing MT"],
      "correct": 3,
      "explanation": "MX."
    },
    {
      "section": "Message standards",
      "question": "You're integrating card authorizations from a switch. Which standard will you likely see?",
      "options": [
        "SWIFT MX",
        "ISO 20022 payments only",
        "ISO 8583",
        "HTML"
      ],
      "correct": 2,
      "explanation": "Cards."
    },
    {
      "section": "Message standards",
      "question": "Which SWIFT format is being replaced?",
      "options": [
        "MX",
        "ISO 20022",
        "MT",
        "Neither"
      ],
      "correct": 2,
      "explanation": "MT to MX."
    },
    {
      "section": "Message standards",
      "question": "Which format is XML-based?",
      "options": [
        "ISO 8583",
        "SWIFT MT",
        "None",
        "ISO 20022"
      ],
      "correct": 3,
      "explanation": "XML."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "What does a message contract define?",
      "options": ["Fields, formats and rules", "Prices for each message type", "Names of the staff involved", "Opening hours of each branch"],
      "correct": 0,
      "explanation": "Contract."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "When should incoming messages be validated?",
      "options": [
        "After settlement",
        "Never",
        "Only monthly",
        "Before processing"
      ],
      "correct": 3,
      "explanation": "Validate first."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "What do transformation and mapping do?",
      "options": ["Encrypt every message before it's sent out", "Delete any messages that fail validation", "Convert formats without losing or misreading data", "Settle the payments between the two banks"],
      "correct": 2,
      "explanation": "Mapping."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "An amount field is mapped from cents into dollars twice by mistake. What kind of error is this?",
      "options": [
        "A mapping error",
        "A settlement error",
        "A KYC failure",
        "A chargeback"
      ],
      "correct": 0,
      "explanation": "Mapping bug."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "A message arrives with a missing mandatory field. What should happen?",
      "options": ["Reject it with a clear error", "Guess the missing value from context", "Process it anyway and fix it later", "Ignore it silently and move on"],
      "correct": 0,
      "explanation": "Validation."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "Converting an ISO 20022 message into your internal payment model is what?",
      "options": ["Settlement between the two banks", "Clearing of the payment details", "Transformation and mapping", "Capture of the payment amount"],
      "correct": 2,
      "explanation": "Mapping."
    },
    {
      "section": "Asynchronous integration",
      "question": "Why do many payment providers respond later rather than immediately?",
      "options": ["Their processing completes asynchronously", "Their systems are broken most of the time", "They don't respond at all to requests", "Regulators require a delay on every reply"],
      "correct": 0,
      "explanation": "Async."
    },
    {
      "section": "Asynchronous integration",
      "question": "What is a webhook?",
      "options": ["A type of loan for platforms", "A card network for online payments", "A database index for payments", "A notification sent when something happens"],
      "correct": 3,
      "explanation": "Webhook."
    },
    {
      "section": "Asynchronous integration",
      "question": "Why must webhook handlers be idempotent?",
      "options": ["Webhooks never repeat, so it's optional", "To slow handlers down under load", "The same notification can arrive more than once", "It's optional, depending on the provider"],
      "correct": 2,
      "explanation": "Repeats."
    },
    {
      "section": "Asynchronous integration",
      "question": "What should handlers verify about a notification?",
      "options": ["That it really came from the provider", "The font used in the payload", "The colour of the provider's logo", "Nothing — notifications are trusted"],
      "correct": 0,
      "explanation": "Authenticity."
    },
    {
      "section": "Asynchronous integration",
      "question": "Which mechanism tells your system that a payment has settled later on?",
      "options": ["A synchronous reply sent at once", "An email sent to the customer", "A trial balance run at day end", "An asynchronous callback/webhook"],
      "correct": 3,
      "explanation": "Callbacks."
    },
    {
      "section": "Asynchronous integration",
      "question": "A fake webhook claims a payment succeeded. What protects you?",
      "options": ["Trusting every webhook that arrives", "Faster servers to handle webhooks", "More logs for each webhook received", "Verifying it's from the provider, e.g. signed"],
      "correct": 3,
      "explanation": "Verification."
    },
    {
      "section": "Correlation and traceability",
      "question": "What does a correlation ID do?",
      "options": ["Encrypts the payment's details", "Sets the interest rate on the payment", "Generates fees for each message", "Links one payment's messages and logs everywhere"],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "section": "Correlation and traceability",
      "question": "How should errors be handled in integrations?",
      "options": ["Explicitly, with enough detail to investigate", "Silently ignored to keep things running", "Only shown to users on the screen", "Deleted once they've been seen"],
      "correct": 0,
      "explanation": "Errors."
    },
    {
      "section": "Correlation and traceability",
      "question": "Support needs to see every system a payment passed through. What enables this?",
      "options": ["Separate random IDs in each system", "Traceability with a shared correlation ID", "No logging, to protect privacy", "Screenshots from each system"],
      "correct": 1,
      "explanation": "Tracing."
    },
    {
      "section": "Secure communication",
      "question": "How are gateway and partner connections protected?",
      "options": ["Encrypted, authenticated channels (keys/certs)", "Plain HTTP connections over the internet", "Shared passwords that are sent by email", "No protection on private network links"],
      "correct": 0,
      "explanation": "Secure channels."
    },
    {
      "section": "Secure communication",
      "question": "Why might payloads be signed?",
      "options": ["So the receiver can detect any changes", "To compress payloads before sending", "To slow down senders that misbehave", "For decoration in the message logs"],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Secure communication",
      "question": "What does signing a message protect against?",
      "options": [
        "Slow networks",
        "Currency changes",
        "Tampering in transit",
        "High fees"
      ],
      "correct": 2,
      "explanation": "Tampering."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What does the routing pipeline do first with each message?",
      "options": [
        "Settle it",
        "Validate it",
        "Delete it",
        "Charge a fee"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What happens to invalid messages in the pipeline?",
      "options": ["They're rejected with clear errors", "They're processed anyway, with a flag", "They're silently dropped from the queue", "They're settled as normal at day end"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What is logged throughout the pipeline?",
      "options": [
        "The customer's password",
        "Nothing",
        "A correlation ID",
        "Card numbers in full"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: route financial messages",
      "question": "After validation, what happens to valid messages?",
      "options": ["They're deleted after validation", "They're mapped to an internal format and routed", "They're emailed to the operations team", "They're printed for manual processing"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Message standards",
      "question": "Which standard would you associate with ATM and POS messages?",
      "options": [
        "ISO 20022 cross-border",
        "SWIFT MX",
        "ISO 8583",
        "CSV"
      ],
      "correct": 2,
      "explanation": "Cards/ATM."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "Why is mapping error-prone?",
      "options": ["Mapping never fails if it compiles", "It only renames files between systems", "Fields can be lost, misread or in wrong units", "It's done by the payment networks"],
      "correct": 2,
      "explanation": "Risk."
    },
    {
      "section": "Asynchronous integration",
      "question": "Synchronous vs asynchronous: which waits for an immediate response?",
      "options": ["Webhooks sent by the provider", "Callbacks registered with it", "Event notifications published", "Synchronous request/response"],
      "correct": 3,
      "explanation": "Sync."
    },
    {
      "section": "Correlation and traceability",
      "question": "Without a correlation ID, what becomes hard?",
      "options": ["Following one payment across all systems", "Encrypting data between systems", "Calculating fees on each payment", "Opening accounts for customers"],
      "correct": 0,
      "explanation": "Tracing."
    },
    {
      "section": "Secure communication",
      "question": "Which is an example of authenticating a partner connection?",
      "options": ["Plain HTTP with no keys", "Mutual TLS with certificates", "No authentication at all", "A password on a public page"],
      "correct": 1,
      "explanation": "Certificates."
    },
    {
      "section": "Message standards",
      "question": "Which pair are both SWIFT message families for international payments?",
      "options": [
        "ISO 8583 and EMV",
        "JSON and CSV",
        "MT and MX",
        "ACH and RTGS"
      ],
      "correct": 2,
      "explanation": "SWIFT families."
    },
    {
      "section": "Correlation and traceability",
      "question": "A payment fails in the third system. What lets you find its earlier messages quickly?",
      "options": [
        "Searching by today's date only",
        "Asking the customer",
        "Searching logs by its correlation ID",
        "Restarting all systems"
      ],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "An API contract says amount is required and positive. A message has -50. What happens?",
      "options": [
        "It's processed",
        "Validation rejects it",
        "It's rounded up",
        "It becomes a refund"
      ],
      "correct": 1,
      "explanation": "Rules."
    },
    {
      "section": "Asynchronous integration",
      "question": "Your system receives a 'payment settled' webhook for a payment it doesn't know. What should it do?",
      "options": ["Create a new payment to match it", "Record and investigate it rather than guess", "Credit a random customer's account", "Ignore it forever, since it's unknown"],
      "correct": 1,
      "explanation": "Unknown event."
    },
    {
      "section": "Correlation and traceability",
      "question": "Where should the correlation ID appear?",
      "options": ["Only in the first message sent", "In every message and log for that payment", "Only in the user interface", "Nowhere — it's only for debugging"],
      "correct": 1,
      "explanation": "Everywhere."
    },
    {
      "section": "Message standards",
      "question": "MT vs MX: which one is the newer format?",
      "options": [
        "MT",
        "MX",
        "They're the same age",
        "Neither exists"
      ],
      "correct": 1,
      "explanation": "Newer."
    },
    {
      "section": "Secure communication",
      "question": "Should financial messages ever travel unencrypted between partners?",
      "options": [
        "Yes, if small",
        "Only on weekends",
        "Only for refunds",
        "No"
      ],
      "correct": 3,
      "explanation": "Encryption."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "What should happen if you can't map a field from an incoming message?",
      "options": ["Fill in a default value silently", "Drop the message silently", "Duplicate the message to retry", "Fail clearly and log it rather than guess"],
      "correct": 3,
      "explanation": "No guessing."
    },
    {
      "section": "Asynchronous integration",
      "question": "A webhook handler processes the same 'refund issued' event twice. What's the risk?",
      "options": [
        "Nothing",
        "Double refund",
        "Faster processing",
        "Lower fees"
      ],
      "correct": 1,
      "explanation": "Duplicate effect."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What kind of messages does the practical use?",
      "options": ["Live messages from real banks", "Customer emails about payments", "Real card numbers from customers", "Simulated financial messages"],
      "correct": 3,
      "explanation": "Simulated."
    },
    {
      "section": "Why should you know this?",
      "question": "Which skill does mapping an ISO 8583 authorization build?",
      "options": ["Turning external messages into your format", "Designing logos for payment pages", "Writing CSS for payment forms", "Opening branches for new customers"],
      "correct": 0,
      "explanation": "Mapping skill."
    },
    {
      "section": "Correlation and traceability",
      "question": "What makes an integration 'traceable'?",
      "options": ["It's encrypted from end to end everywhere", "It stays fast under very heavy load", "Each payment can be followed through every system", "It's cheap to run and easy to maintain"],
      "correct": 2,
      "explanation": "Traceability."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "Why agree an API contract before building an integration?",
      "options": ["It's a legal formality, nothing more", "It slows the teams down needlessly", "It's not needed for simple integrations", "Both sides know what to send and expect"],
      "correct": 3,
      "explanation": "Contracts."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"This maps a card authorization into an internal format. What does it print?","options":["authorization 12550","authorization 125.50","other 12550","authorization 000000012550"],"correct":0,"explanation":"The MTI matches \"0100\", and Number() turns the zero-padded string into 12550 (minor units); nothing divides it by 100.","code":"// card authorization from the switch (ISO 8583 style fields)\nconst iso = { mti: \"0100\", amount: \"000000012550\", currency: \"840\" };\nconst internal = {\n  type: iso.mti === \"0100\" ? \"authorization\" : \"other\",\n  amountMinor: Number(iso.amount),\n  currency: iso.currency,\n};\nconsole.log(internal.type, internal.amountMinor);"},
    {"section":"Why should you know this?","question":"In the lesson's terms, how did INC-2 fail?","options":["It was malformed","It was lost","It was mapped wrongly","It was duplicated"],"correct":2,"explanation":"The message itself was fine but the conversion into the internal model misread the amount; INC-1 is malformed and INC-3 is lost.","code":"INC-1  message arrived without its mandatory \"currency\" field\nINC-2  partner sent 2500.00 EUR; our model stored 25.00 EUR\nINC-3  provider's callback never arrived; payment stuck pending\nINC-4  partner sent 75.00 USD; our model stored 75.00 USD\n(INC-4 is the expected result, for comparison)"},
    {"section":"Message standards","question":"From the lesson's descriptions, which standard does this excerpt most likely use?","options":["ISO 8583","ISO 20022","SWIFT MT","A JSON webhook"],"correct":1,"explanation":"ISO 20022 is the modern, data-rich XML-based standard for payments; ISO 8583 is for card messages and MT is SWIFT's older non-XML format.","code":"<Document>\n  <FIToFICstmrCdtTrf>\n    <CdtTrfTxInf>\n      <IntrBkSttlmAmt Ccy=\"EUR\">2500.00</IntrBkSttlmAmt>\n      <Dbtr><Nm>Ana Brown</Nm></Dbtr>\n      <Cdtr><Nm>Kingston Supplies Ltd</Nm></Cdtr>"},
    {"section":"Message standards","question":"Which standard do these messages from the card switch most likely use?","options":["ISO 20022","SWIFT MT","SWIFT MX","ISO 8583"],"correct":3,"explanation":"ISO 8583 is the long-standing standard for card transaction messages such as authorizations and reversals.","code":"source: card switch\nMTI 0100  authorization request    card ****4417  amount 125.50\nMTI 0110  authorization response   approved\nMTI 0400  reversal request         card ****4417  amount 125.50\nMTI 0410  reversal response        accepted"},
    {"section":"Message standards","question":"In the lesson's terms, what migration does this notice describe?","options":["SWIFT MX to SWIFT MT, which is the newer family","ISO 8583 to ISO 20022 for card authorizations","SWIFT MT to SWIFT MX, which is ISO 20022-based","ISO 20022 to ISO 8583 for cross-border payments"],"correct":2,"explanation":"SWIFT MX messages are ISO 20022-based and are replacing the older MT types.","code":"Notice from our correspondent bank\nFrom November, cross-border payment instructions sent over SWIFT\nmust use the XML pacs.008 message instead of the MT103 format.\nMT103 will be accepted until the end of the coexistence period.\nPlease update your outbound mapping."},
    {"section":"Message standards","question":"Which row of this integration plan names the wrong standard?","options":["domestic credit transfer as XML","card reversal from the switch","cross-border payment, legacy format","cross-border payment, new format"],"correct":0,"explanation":"ISO 8583 is for card messages; an XML payment message points to ISO 20022.","code":"Incoming message                         Expected standard\ncard authorization from the switch       ISO 8583\ncard reversal from the switch            ISO 8583\ncross-border payment, legacy format      SWIFT MT\ncross-border payment, ISO 20022         SWIFT MX\ndomestic credit transfer as XML          ISO 8583"},
    {"section":"Message standards","question":"How are SWIFT MX and ISO 20022 related?","options":["MX is the older family that MT is now replacing","MX is ISO 8583 card traffic carried over SWIFT","MX is a CSV statement format that SWIFT sends","MX is SWIFT's family of ISO 20022-based messages"],"correct":3,"explanation":"SWIFT MX messages are SWIFT's ISO 20022-based messages, and they are replacing MT."},
    {"section":"Message standards","question":"Which statement about message standards is false?","options":["ISO 8583 carries card authorizations","ISO 8583 is replacing SWIFT MT","ISO 20022 is an XML-based standard","SWIFT MX is replacing SWIFT MT"],"correct":1,"explanation":"SWIFT MT is being replaced by SWIFT MX (ISO 20022-based); ISO 8583 is the card message standard."},
    {"section":"Message standards","question":"This international payment arrives over SWIFT. Which family is it, given the lesson?","options":["SWIFT MT","SWIFT MX","ISO 8583","ISO 20022 XML"],"correct":0,"explanation":"It arrives over SWIFT but isn't XML, so it isn't MX (ISO 20022-based); it's SWIFT's older MT format.","code":"{1:F01BANKJMKXAXXX0000000000}\n{2:I103BANKUS33XXXXN}\n{4:\n:20:REF-55120\n:32A:261212USD2500,00\n:50K:/0015520193 ANA BROWN\n-}"},
    {"section":"Message standards","question":"A partner offers both MT and MX for a new cross-border integration. Which does the lesson point to?","options":["MT, because it is the newer format","MT, because MX is only for cards","MX, because it is replacing MT","MX, because MT is ISO 8583-based"],"correct":2,"explanation":"SWIFT MX, SWIFT's ISO 20022-based messages, are replacing the older MT types."},
    {"section":"Contracts, validation and mapping","question":"What does this validator print?","options":["currency missing; id missing","currency missing; amount must be > 0","amount must be > 0; currency missing","valid"],"correct":1,"explanation":"Required fields are checked first: currency is absent. Then amount is present but 0, which fails the positive rule.","code":"const contract = { required: [\"id\", \"amount\", \"currency\"], positive: [\"amount\"] };\nfunction validate(msg) {\n  const errors = contract.required.filter((f) => msg[f] === undefined).map((f) => f + \" missing\");\n  for (const f of contract.positive)\n    if (msg[f] !== undefined && !(msg[f] > 0)) errors.push(f + \" must be > 0\");\n  return errors;\n}\nconsole.log(validate({ id: \"P1\", amount: 0 }).join(\"; \") || \"valid\");"},
    {"section":"Contracts, validation and mapping","question":"The internal model stores minor units (cents). What does this print, and is the mapping right?","options":["250000, which rightly means 2,500.00 EUR","2500, which rightly means 2,500.00 EUR","NaN, because of the decimal point","2500, which wrongly means 25.00 EUR"],"correct":3,"explanation":"parseInt stops at the \".\" and returns 2500, which in minor units is 25.00 EUR: a mapping that misreads the data.","code":"// incoming ISO 20022-style amount, 2,500.00 EUR\nconst incoming = { amount: \"2500.00\", ccy: \"EUR\" };\nconst internal = {\n  amountMinor: parseInt(incoming.amount),\n  currency: incoming.ccy,\n};\nconsole.log(internal.amountMinor);"},
    {"section":"Contracts, validation and mapping","question":"Which field breaks the contract?","options":["amount","debtorAccount","currency","None of them"],"correct":2,"explanation":"\"US\" has two letters, but the contract requires a 3-character code, so validation must reject the message before processing.","code":"Contract   amount        text, decimal, > 0, required\n           currency      3-character code, required\n           debtorAccount required\nMessage    amount        \"150.00\"\n           currency      \"US\"\n           debtorAccount \"001-552-0193\""},
    {"section":"Contracts, validation and mapping","question":"What does this print, and what problem does it show?","options":["3 undefined, the invoice note is lost","4 Invoice 4471, nothing is lost","3 Invoice 4471, the key is renamed","4 undefined, the value is misread"],"correct":0,"explanation":"The mapper copies only three fields, so the remittance information is dropped: mapping must not lose data.","code":"function toInternal(msg) {\n  return { id: msg.id, amount: msg.amount, currency: msg.currency };\n}\nconst m = { id: \"P9\", amount: \"75.00\", currency: \"USD\",\n            remittanceInfo: \"Invoice 4471\" };\nconst out = toInternal(m);\nconsole.log(Object.keys(out).length, out.remittanceInfo);"},
    {"section":"Contracts, validation and mapping","question":"What went wrong in this mapping?","options":["Nothing; both formats give 11 April","The partner meant 11 April; it was right","The message is malformed and needs rejecting","The partner meant 4 November; it was misread"],"correct":3,"explanation":"Under the contract 04/11/2026 is 4 November; mapping it with the wrong format misreads the data.","code":"Partner contract:   valueDate is DD/MM/YYYY\nOur mapper assumes: MM/DD/YYYY\nIncoming field:     \"valueDate\": \"04/11/2026\"\nMapped internal:    valueDate = 2026-04-11\nPartner meant:      ?"},
    {"section":"Contracts, validation and mapping","question":"What is wrong with this handler?","options":["It maps before it posts to the ledger","It validates only after the payment is posted","It throws an error instead of logging one","It joins the errors into a single message"],"correct":1,"explanation":"Incoming messages must be validated against the contract before processing; here an invalid message is already posted.","code":"async function handle(raw) {\n  const payment = mapToInternal(raw);    // step 1\n  await ledger.post(payment);            // step 2\n  const errors = validate(raw);          // step 3\n  if (errors.length) throw new Error(errors.join(\"; \"));\n}"},
    {"section":"Contracts, validation and mapping","question":"What does this mapping code print?","options":["unmapped currency 388","USD unmapped currency 388","USD undefined","USD"],"correct":0,"explanation":"Both arguments are evaluated before console.log runs, and \"388\" throws, so only the catch prints. The mapper fails clearly instead of guessing.","code":"const ccy = { \"840\": \"USD\", \"978\": \"EUR\" };\nfunction mapCurrency(code) {\n  const c = ccy[code];\n  if (!c) throw new Error(`unmapped currency ${code}`);\n  return c;\n}\ntry { console.log(mapCurrency(\"840\"), mapCurrency(\"388\")); }\ncatch (e) { console.log(e.message); }"},
    {"section":"Contracts, validation and mapping","question":"Why validate messages against the contract before processing them?","options":["So the mapping step can guess missing fields","So processing can skip the mapping step","So bad messages never reach posting or routing","So the partner can resend a message later"],"correct":2,"explanation":"Incoming messages must be validated against the contract before processing, so invalid ones are stopped before they have any effect."},
    {"section":"Asynchronous integration","question":"What does this webhook handler print?","options":["processed,processed,processed 150","processed,duplicate,processed 100","processed,duplicate,duplicate 50","processed,duplicate,processed 150"],"correct":1,"explanation":"The repeated evt_1 is recognised and skipped, so only two credits of 50 are applied.","code":"const handled = new Set(); let credits = 0;\nfunction onWebhook(evt) {\n  if (handled.has(evt.id)) return \"duplicate\";\n  handled.add(evt.id); credits += evt.amount;\n  return \"processed\";\n}\nconst r = [onWebhook({ id: \"evt_1\", amount: 50 }), onWebhook({ id: \"evt_1\", amount: 50 }),\n           onWebhook({ id: \"evt_2\", amount: 50 })];\nconsole.log(r.join(\",\"), credits);"},
    {"section":"Asynchronous integration","question":"What does this print, and is the handler right?","options":["2, which is correct","3, because nothing is de-duplicated","1, which is correct","1, because it de-duplicates on amount"],"correct":3,"explanation":"evt_8 is a different notification but has the same amount, so it is wrongly skipped; the key should identify the notification (evt.id), giving 2.","code":"const handled = new Set(); let refunds = 0;\nfunction onRefund(evt) {\n  if (handled.has(evt.amount)) return;   // de-duplication key\n  handled.add(evt.amount); refunds++;\n}\nonRefund({ id: \"evt_7\", paymentId: \"P1\", amount: 20 });\nonRefund({ id: \"evt_8\", paymentId: \"P2\", amount: 20 });\nonRefund({ id: \"evt_7\", paymentId: \"P1\", amount: 20 });\nconsole.log(refunds);"},
    {"section":"Asynchronous integration","question":"What should happen at 10:42:13?","options":["Mark po_81 settled without any checks","Ignore it, since 202 already meant settled","Verify the sender, then mark po_81 settled","Create a new payout record for evt_31"],"correct":2,"explanation":"The provider responded later through a webhook; the handler should verify it came from the provider and then update po_81, once.","code":"10:00:00  POST /payouts -> 202 Accepted { \"id\": \"po_81\", \"status\": \"pending\" }\n10:00:00  our system records po_81 as pending\n10:42:13  webhook received:\n          { \"id\": \"evt_31\", \"type\": \"payout.settled\", \"payout\": \"po_81\" }\n10:42:13  next action = ?"},
    {"section":"Asynchronous integration","question":"The handler is not idempotent. What happened to the customer?","options":["They were credited twice for one payment","Nothing; attempt 1 failed, so one credit","They were not credited at all","The provider refunded the customer"],"correct":0,"explanation":"The same notification arrived twice; without idempotent handling both deliveries took effect.","code":"provider delivery log\nevt_44 payment.settled  attempt 1  -> your endpoint timed out\n       (your handler had already credited the customer)\nevt_44 payment.settled  attempt 2  -> 200 OK\n       (your handler credited the customer again)"},
    {"section":"Asynchronous integration","question":"Which two lesson rules does this webhook endpoint break?","options":["It replies too soon and uses JSON","It should poll instead of listening","It must turn events into ISO 8583","It checks neither sender nor duplicates"],"correct":3,"explanation":"Handlers must be idempotent and should verify that the notification really came from the provider; this one does neither.","code":"app.post(\"/webhooks/provider\", (req, res) => {\n  const evt = req.body;              // { id, type, paymentId }\n  if (evt.type === \"payment.succeeded\") markPaid(evt.paymentId);\n  res.sendStatus(200);\n});"},
    {"section":"Asynchronous integration","question":"Which two things does the lesson say webhook handlers need?","options":["XML payloads and ISO 8583 fields","Idempotency and verifying the sender","Polling and ignoring every repeat","Batching and skipping signatures"],"correct":1,"explanation":"The same notification can arrive more than once, so handlers must be idempotent, and they should verify it came from the provider."},
    {"section":"Asynchronous integration","question":"A 'payment settled' webhook arrives, but its sender check fails. What should your system do?","options":["Reject it and leave the payment unchanged","Mark the payment settled, then check later","Process it once, since it is not a duplicate","Forward it to the ledger for posting"],"correct":0,"explanation":"Handlers should verify that a notification really came from the provider; one that fails the check must not change anything."},
    {"section":"Correlation and traceability","question":"Which system breaks end-to-end traceability for this payment?","options":["The gateway","The payment hub","The RTGS adapter","The ledger"],"correct":2,"explanation":"A correlation ID must link every message and log entry for the payment; the adapter's lines, including the error, can't be linked.","code":"gateway       corr=c-551  payment received\npayment-hub   corr=c-551  validated, routed to RTGS\nrtgs-adapter  corr=-      sent to rail\nrtgs-adapter  corr=-      ERROR rail rejected: invalid account\nledger        corr=c-551  not posted"},
    {"section":"Correlation and traceability","question":"What is wrong with this hub handler?","options":["It logs the payment ID along with the correlation ID","It replaces the payment's incoming correlation ID","It should send the message without any correlation ID","It should create a fresh correlation ID for each log line"],"correct":1,"explanation":"One correlation ID must follow the payment through every system; generating a new one breaks the link to the gateway's logs.","code":"function hubHandle(msg) {         // msg.corr came from the gateway\n  const corr = crypto.randomUUID();\n  log({ corr, step: \"routed\", payment: msg.paymentId });\n  return adapter.send({ ...msg, corr });\n}"},
    {"section":"Correlation and traceability","question":"Which error entry follows the lesson's rules for errors?","options":["Entry A","Entry B","Entry C","Entry D"],"correct":2,"explanation":"Errors must be handled explicitly and recorded with enough detail to investigate; only C has the correlation ID and the details.","code":"A: ERROR something went wrong\nB: ERROR payment failed\nC: ERROR corr=c-551 step=map field=amount value=\"12,50\" reason=\"not a decimal\"\nD: (error caught and ignored; nothing logged)\n(the four entries are for the same failure)"},
    {"section":"Correlation and traceability","question":"What does this program print?","options":["gateway > hub > hub > adapter","gateway > adapter","gateway > hub > adapter","hub > hub"],"correct":2,"explanation":"Filtering on one correlation ID follows that payment end to end; the hub line for c-2 belongs to another payment.","code":"const logs = [\n  { sys: \"gateway\", corr: \"c-1\", msg: \"received\" },\n  { sys: \"hub\", corr: \"c-2\", msg: \"received\" },\n  { sys: \"hub\", corr: \"c-1\", msg: \"routed\" },\n  { sys: \"adapter\", corr: \"c-1\", msg: \"rejected\" },\n];\nconsole.log(logs.filter((l) => l.corr === \"c-1\").map((l) => l.sys).join(\" > \"));"},
    {"section":"Correlation and traceability","question":"Which statement about correlation IDs is false?","options":["Each system should generate its own new one","Every log entry for the payment carries it","It links one payment's messages across systems","It lets support follow a payment end to end"],"correct":0,"explanation":"A correlation ID links every message and log entry for one payment across systems, so it must be passed on, not replaced."},
    {"section":"Secure communication","question":"What does this signing check print?","options":["true true","false false","false true","true false"],"correct":3,"explanation":"The signature only matches the exact payload it was made for, so the altered payload fails: signing lets the receiver check it wasn't altered.","code":"const crypto = require(\"node:crypto\");\nconst secret = \"shared-demo-secret\";\nconst body = '{\"id\":\"evt_9\",\"type\":\"payment.settled\"}';\nconst sig = crypto.createHmac(\"sha256\", secret).update(body).digest(\"hex\");\nconst tampered = body.replace(\"settled\", \"failed\");\nconst check = (b) => crypto.createHmac(\"sha256\", secret).update(b).digest(\"hex\") === sig;\nconsole.log(check(body), check(tampered));"},
    {"section":"Secure communication","question":"What is wrong with this partner connection, according to the lesson?","options":["The timeout is too short for a payment gateway","The channel is neither encrypted nor authenticated","The URL should point to SWIFT, not to the gateway","Payload signing should replace the encryption"],"correct":1,"explanation":"Gateway and partner connections use encrypted channels authenticated with keys or certificates; plain http with no auth has neither.","code":"partner: kingston-trust-gateway\nurl: http://gateway.kingstontrust.example/payments\nauth: none\npayload_signing: disabled\ntimeout_seconds: 30"},
    {"section":"Secure communication","question":"Which statement correctly separates encryption and signing?","options":["Encryption protects the channel; signing shows no alteration","Signing hides the payload; encryption proves it's unaltered","Both do the same job, so using one of them is enough","Neither is needed once a correlation ID is logged"],"correct":0,"explanation":"Connections use encrypted channels; payloads may also be signed so the receiver can check they weren't altered."},
    {"section":"Secure communication","question":"What does the lesson say authenticates gateway and partner connections?","options":["The customer's card PIN","The correlation ID","Keys or certificates","The message's amount"],"correct":2,"explanation":"Gateway and partner connections use encrypted channels, authenticated with keys or certificates."},
    {"section":"Secure communication","question":"What should the receiver conclude?","options":["The amount is valid because the payload parsed","It may be altered or not from the partner; reject it","Only the signature is wrong, so process the payment","Ask the customer to confirm the amount by email"],"correct":1,"explanation":"A signature lets the receiver check the payload wasn't altered; a mismatch means it can't be trusted.","code":"received payload:   {\"payment\":\"P-71\",\"amount\":\"9500.00\"}\nsignature header:   3f9a...e1\nrecomputed over the payload with the partner's key: 77c0...4b\nthe two values do not match\nresult = ?"},
    {"section":"Practical: route financial messages","question":"What does this pipeline sketch print?","options":["[c-9] refund -> payment-hub","[c-9] reject: amount must be > 0","reject: corr missing","[c-9] refund -> manual-review"],"correct":3,"explanation":"The message is valid (corr present, amount 30 > 0), but \"refund\" has no route, so the ?? fallback sends it to manual-review.","code":"const route = { card: \"switch\", transfer: \"payment-hub\" };\nfunction pipeline(msg) {\n  if (!msg.corr) return \"reject: corr missing\";\n  if (!(msg.amount > 0)) return `[${msg.corr}] reject: amount must be > 0`;\n  const dest = route[msg.kind] ?? \"manual-review\";\n  return `[${msg.corr}] ${msg.kind} -> ${dest}`;\n}\nconsole.log(pipeline({ corr: \"c-9\", kind: \"refund\", amount: 30 }));"},
    {"section":"Practical: route financial messages","question":"Which message's handling breaks the practical's requirements?","options":["msg 1","msg 2","msg 3","msg 4"],"correct":2,"explanation":"Invalid messages must be rejected with clear errors and a correlation ID logged throughout; msg 3 was silently dropped.","code":"msg 1  valid    -> mapped, routed to payment-hub   corr=c-1\nmsg 2  invalid  -> rejected: \"currency missing\"     corr=c-2\nmsg 3  invalid  -> dropped, nothing logged\nmsg 4  valid    -> mapped, routed to switch        corr=c-4\n(all four were simulated messages)"},
    {"section":"Practical: route financial messages","question":"In what order does the practical's pipeline handle a message?","options":["Validate, then transform, then route it","Route, then validate, then transform it","Transform, then route, then validate it","Validate, then route, then transform it"],"correct":0,"explanation":"The pipeline validates messages, rejects invalid ones, transforms valid ones into the internal format and routes them, logging a correlation ID throughout."},
    {"section":"Practical: route financial messages","question":"Which rejection meets the practical's 'clear errors' requirement?","options":["#1","#2","#3","#4"],"correct":2,"explanation":"Only #3 says what is wrong and carries the correlation ID; the others give the sender nothing to fix.","code":"reject #1: \"Error\"\nreject #2: \"Invalid message\"\nreject #3: \"corr=c-12: field 'currency' is required but missing\"\nreject #4: \"500 Internal Server Error\"\n(each was returned for the same invalid message)"},
    {"section":"Why should you know this?","question":"Which of these is one of the lesson's three use cases for this topic?","options":["Printing card plastics for a new card programme","Processing a twice-delivered webhook only once","Setting the fees a card network charges merchants","Choosing the colours of a payment checkout page"],"correct":1,"explanation":"Use case 2: a webhook from a payment provider arrives twice, and your handler processes it once."},
  ] as SeedQuestion[]).map(retireAt([2,3,9,10,20,28,31,33,37,43,44,46,47,48,49])),
};
