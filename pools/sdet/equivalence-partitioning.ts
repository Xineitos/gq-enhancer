import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Idea";
const B = "Valid and Invalid Partitions";
const C = "Worked Example";
const D = "Strengths and Limits";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "equivalence-partitioning",
  idPrefix: "sdet.ep",
  questions: [
    q(A, "What is equivalence partitioning?", ["Testing every possible value of the input field", "Grouping inputs that behave alike; testing one per group", "Testing only the values at each partition boundary", "Picking input values at random within the range"], 1, "Representative values."),
    q(A, "Is EP black-box or white-box?", ["White-box", "Black-box", "Neither", "Static only"], 1, "Spec-based."),
    q(A, "What's the assumption behind EP?", ["All values in a given input range will fail", "If one value in a class works, the rest should too", "Boundaries never contain any real defects", "Inputs should always be chosen at random"], 1, "Same behaviour within a class."),
    q(A, "What's the main benefit of EP?", ["It produces more tests overall", "Fewer tests, still covering each behaviour class", "It finds every bug in the input handling", "It needs no requirements to work"], 1, "Efficiency."),
    q(A, "Can EP apply to outputs as well as inputs?", ["No", "Yes", "Only outputs", "Only numbers"], 1, "Output partitions too."),
    q(A, "How many values per partition does basic EP test?", ["All of them", "One representative", "Two per class", "Ten per class"], 1, "One is enough in theory."),
    q(A, "Which inputs can be partitioned?", ["Only integer inputs that fall within a range", "Numbers, strings, dates, options, file types, more", "Only free-text string inputs on web forms", "Only boolean inputs such as checkboxes"], 1, "Any domain."),
    q(A, "EP is derived from?", ["The source code", "The spec/requirements", "The defect logs", "The database schema only"], 1, "Spec-driven."),
    q(A, "Another name for an equivalence partition?", ["Boundary", "Equivalence class", "Decision rule", "State"], 1, "Same thing."),
    q(A, "If a partition's representative fails, what does EP assume?", ["The others will pass, since one failure is noise", "The others likely fail the same way", "Nothing — each value must be tested alone", "The test tool is probably broken"], 1, "Shared behaviour."),
    q(B, "Field accepts 18–65. How many partitions (valid + invalid, numeric)?", ["1", "3", "2", "5"], 1, "<18, 18–65, >65."),
    q(B, "Field accepts 18–65. Which is a valid representative?", ["17", "30", "70", "-1"], 1, "Inside range."),
    q(B, "Field accepts 18–65. Which is an invalid representative?", ["30", "10", "40", "50"], 1, "Below range."),
    q(B, "Minimum EP tests for a single range field (valid and below/above)?", ["1", "3", "2", "6"], 1, "One per partition."),
    q(B, "Why test invalid partitions one at a time?", ["It runs the whole test suite faster", "One error can mask another if combined", "JUnit requires invalid tests to be separate", "There's no real reason to separate them"], 1, "Avoid masking."),
    q(B, "Can several valid partitions be combined in one test?", ["Never", "Yes, where possible", "Only invalid ones", "Only with tools"], 1, "Reduce count."),
    q(B, "Besides out-of-range numbers, what other invalid partitions might an age field have?", ["None beyond the range", "Non-numeric, decimals, empty", "Only negative numbers", "Only zero"], 1, "Type/format errors."),
    q(B, "A dropdown with 'Red', 'Green', 'Blue' each behaving differently has how many valid partitions?", ["1", "3", "2", "4"], 1, "One per option."),
    q(B, "Password 8–20 chars. Valid partition?", ["1–7", "8–20", "21+", "0"], 1, "Allowed lengths."),
    q(B, "Password 8–20 chars. Invalid partitions?", ["None — any length is fine", "Fewer than 8 and more than 20", "Only an empty password", "Only exactly 21 characters"], 1, "Below and above."),
    q(B, "A field accepts only even numbers 2–10. Valid partition?", ["All 1–10", "Even numbers 2–10", "Odd numbers", "0"], 1, "Rule-defined."),
    q(B, "For a field accepting 'Y' or 'N', which is invalid?", ["Y", "X", "N", "Both Y and N"], 1, "Outside the set."),
    q(B, "A partition is called invalid when?", ["It contains many values", "Its values should be rejected", "It contains few values", "It has boundaries"], 1, "Expected rejection."),
    q(C, "Orders: <$50 → 0%, $50–199.99 → 5%, $200+ → 10%, negative rejected. Number of partitions?", ["3", "4", "5", "2"], 1, "Negative, 0–49.99, 50–199.99, 200+."),
    q(C, "Same rules. Which set covers each partition once?", ["10, 20, 30, 40", "-5, 20, 100, 500", "50, 51, 52, 53", "200, 300, 400, 500"], 1, "One per class."),
    q(C, "Same rules. Which value is in the 5% partition?", ["49", "120", "250", "-1"], 1, "50–199.99."),
    q(C, "Same rules. Output partitions are?", ["Only the valid ones", "0%, 5%, 10% and 'rejected'", "Only the 10% one", "None at all"], 1, "Each outcome."),
    q(C, "Shipping: domestic postcodes vs international vs blank. How many partitions?", ["1", "3", "2", "4"], 1, "Each format plus blank."),
    q(C, "Ticket price: child (0–12), adult (13–64), senior (65+). Minimum valid EP tests?", ["1", "3", "2", "65"], 1, "One per group."),
    q(C, "Same ticket rules plus negative ages invalid. Total minimum EP tests?", ["3", "4", "5", "2"], 1, "3 valid + 1 invalid."),
    q(C, "File upload accepts .jpg and .png up to 5MB. Which is an invalid partition?", ["photo.jpg 2MB", ".gif files", "image.png 1MB", "icon.png 4MB"], 1, "Wrong type."),
    q(C, "Same upload. Another invalid partition?", ["A 3MB .png file", "Files over 5MB", "A 1MB .jpg file", "A 4MB .jpg file"], 1, "Too large."),
    q(C, "Quantity 1–99. Testing 1, 50 and 99 only covers?", ["All partitions", "Only the valid partition", "Only invalid partitions", "Nothing"], 1, "Misses invalid."),
    q(C, "Discount code field: valid codes, expired codes, unknown codes. How many partitions?", ["1", "3", "2", "5"], 1, "Each behaves differently."),
    q(C, "Grades: 0–49 Fail, 50–74 Pass, 75–100 Distinction. Which value represents Pass?", ["40", "60", "80", "101"], 1, "50–74."),
    q(C, "Grades as above, scores outside 0–100 invalid. Number of partitions?", ["3", "5", "4", "6"], 1, "<0, Fail, Pass, Distinction, >100."),
    q(D, "EP's main weakness?", ["It produces far too many tests to run", "It can miss defects at partition boundaries", "It requires access to the source code", "It only works for string-type inputs"], 1, "Edges."),
    q(D, "Which technique is usually paired with EP?", ["Decision tables only", "Boundary value analysis", "Exploratory only", "Load testing"], 1, "Covers edges."),
    q(D, "An off-by-one bug (> instead of >=) is best caught by?", ["EP mid-range values", "Boundary value analysis", "Smoke testing", "Code review only"], 1, "Edges."),
    q(D, "Does EP handle combinations of conditions well?", ["Yes — it handles them perfectly", "Not really — use decision tables", "Only for numeric inputs", "Only when combined with BVA"], 1, "Single inputs."),
    q(D, "If partitions are identified wrongly, what happens?", ["Nothing — the tests still cover everything", "Tests miss real behaviour differences", "The tests run faster than they should", "More bugs are found than expected"], 1, "Garbage in, garbage out."),
    q(D, "EP reduces test count most when?", ["Inputs are tiny", "Input domains are large", "There's one value", "Inputs are boolean only"], 1, "Big domains."),
    q(D, "Which is an advantage of EP for automation?", ["There's no real advantage for automation", "A small, data-driven set of representative values", "It requires no test data at all to automate", "It removes the need for assertions in tests"], 1, "Compact data sets."),
    q(D, "A tester picks 5 values all from the same partition. Problem?", ["None — more values are safer", "Redundant — they test the same behaviour", "Too few values for that partition", "It gives perfect coverage"], 1, "Waste."),
    q(D, "EP helps answer which interview question?", ["How do you deploy the application?", "How many tests would you write for this field?", "What's your salary expectation for the role?", "What's Java used for in test automation?"], 1, "Classic question."),
    q(D, "Hidden partitions (e.g. internal rule for VIP customers) are found by?", ["Ignoring them, since they're out of scope", "Asking about business rules; reading requirements closely", "Random clicking through the app until something odd happens", "Running load tests to see which customers behave differently"], 1, "Domain knowledge."),
    q(B, "An empty input for a required field is which partition?", ["Valid", "Invalid", "Boundary", "Output"], 1, "Should be rejected."),
    q(C, "Age field 18–65. Tests 10, 30, 70 cover?", ["Only valid", "All three partitions", "Only invalid", "Boundaries"], 1, "One each."),
    q(A, "Testing 'one value per class' is efficient because?", ["The test tools require one value per class", "Values in a class are handled the same", "It's a random sampling method that's fair", "It's a legal requirement for testing"], 1, "Shared processing."),
    q(D, "Should EP be your only test design technique?", ["Yes — it covers every type of defect", "No — combine with BVA, decision tables, experience", "Only for API testing, not for UI fields", "Only for manual testing, not automation"], 1, "Toolbox."),
  ],
};
