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
    q(A, "What is equivalence partitioning?", ["Testing every value", "Dividing inputs into classes expected to behave the same, testing one per class", "Testing only boundaries", "Random testing"], 1, "Representative values."),
    q(A, "Is EP black-box or white-box?", ["White-box", "Black-box", "Neither", "Static only"], 1, "Spec-based."),
    q(A, "What's the assumption behind EP?", ["All values fail", "If one value in a partition works, others in it should too", "Boundaries never fail", "Inputs are random"], 1, "Same behaviour within a class."),
    q(A, "What's the main benefit of EP?", ["More tests", "Fewer tests while covering each behaviour class", "Finds all bugs", "No requirements needed"], 1, "Efficiency."),
    q(A, "Can EP apply to outputs as well as inputs?", ["No", "Yes", "Only outputs", "Only numbers"], 1, "Output partitions too."),
    q(A, "How many values per partition does basic EP test?", ["All", "One representative", "Two", "Ten"], 1, "One is enough in theory."),
    q(A, "Which inputs can be partitioned?", ["Only integers", "Numbers, strings, dates, options, file types and more", "Only strings", "Only booleans"], 1, "Any domain."),
    q(A, "EP is derived from?", ["The code", "The specification/requirements", "Defect logs", "Database schemas only"], 1, "Spec-driven."),
    q(A, "Another name for an equivalence partition?", ["Boundary", "Equivalence class", "Decision rule", "State"], 1, "Same thing."),
    q(A, "If a partition's representative fails, what does EP assume?", ["Others pass", "Others likely fail the same way", "Nothing", "The tool is broken"], 1, "Shared behaviour."),
    q(B, "Field accepts 18–65. How many partitions (valid + invalid, numeric)?", ["1", "3", "2", "5"], 1, "<18, 18–65, >65."),
    q(B, "Field accepts 18–65. Which is a valid representative?", ["17", "30", "70", "-1"], 1, "Inside range."),
    q(B, "Field accepts 18–65. Which is an invalid representative?", ["30", "10", "40", "50"], 1, "Below range."),
    q(B, "Minimum EP tests for a single range field (valid and below/above)?", ["1", "3", "2", "6"], 1, "One per partition."),
    q(B, "Why test invalid partitions one at a time?", ["Faster", "One error can mask another if combined", "Required by JUnit", "No reason"], 1, "Avoid masking."),
    q(B, "Can several valid partitions be combined in one test?", ["Never", "Yes, where possible", "Only invalid ones", "Only with tools"], 1, "Reduce count."),
    q(B, "Besides out-of-range numbers, what other invalid partitions might an age field have?", ["None", "Non-numeric, decimals, empty", "Only negative", "Only zero"], 1, "Type/format errors."),
    q(B, "A dropdown with 'Red', 'Green', 'Blue' each behaving differently has how many valid partitions?", ["1", "3", "2", "4"], 1, "One per option."),
    q(B, "Password 8–20 chars. Valid partition?", ["1–7", "8–20", "21+", "0"], 1, "Allowed lengths."),
    q(B, "Password 8–20 chars. Invalid partitions?", ["None", "Fewer than 8 and more than 20", "Only empty", "Only 21"], 1, "Below and above."),
    q(B, "A field accepts only even numbers 2–10. Valid partition?", ["All 1–10", "Even numbers 2–10", "Odd numbers", "0"], 1, "Rule-defined."),
    q(B, "For a field accepting 'Y' or 'N', which is invalid?", ["Y", "X", "N", "Both Y and N"], 1, "Outside the set."),
    q(B, "A partition is called invalid when?", ["It's large", "Values in it should be rejected by the system", "It's small", "It has boundaries"], 1, "Expected rejection."),
    q(C, "Orders: <$50 → 0%, $50–199.99 → 5%, $200+ → 10%, negative rejected. Number of partitions?", ["3", "4", "5", "2"], 1, "Negative, 0–49.99, 50–199.99, 200+."),
    q(C, "Same rules. Which set covers each partition once?", ["10, 20, 30, 40", "-5, 20, 100, 500", "50, 51, 52, 53", "200, 300, 400, 500"], 1, "One per class."),
    q(C, "Same rules. Which value is in the 5% partition?", ["49", "120", "250", "-1"], 1, "50–199.99."),
    q(C, "Same rules. Output partitions are?", ["Only valid", "0%, 5%, 10% and 'rejected'", "Only 10%", "None"], 1, "Each outcome."),
    q(C, "Shipping: domestic postcodes vs international vs blank. How many partitions?", ["1", "3", "2", "4"], 1, "Each format plus blank."),
    q(C, "Ticket price: child (0–12), adult (13–64), senior (65+). Minimum valid EP tests?", ["1", "3", "2", "65"], 1, "One per group."),
    q(C, "Same ticket rules plus negative ages invalid. Total minimum EP tests?", ["3", "4", "5", "2"], 1, "3 valid + 1 invalid."),
    q(C, "File upload accepts .jpg and .png up to 5MB. Which is an invalid partition?", ["photo.jpg 2MB", ".gif files", "image.png 1MB", "icon.png 4MB"], 1, "Wrong type."),
    q(C, "Same upload. Another invalid partition?", ["3MB .png", "Files larger than 5MB", "1MB .jpg", "4MB .jpg"], 1, "Too large."),
    q(C, "Quantity 1–99. Testing 1, 50 and 99 only covers?", ["All partitions", "Only the valid partition", "Only invalid partitions", "Nothing"], 1, "Misses invalid."),
    q(C, "Discount code field: valid codes, expired codes, unknown codes. How many partitions?", ["1", "3", "2", "5"], 1, "Each behaves differently."),
    q(C, "Grades: 0–49 Fail, 50–74 Pass, 75–100 Distinction. Which value represents Pass?", ["40", "60", "80", "101"], 1, "50–74."),
    q(C, "Grades as above, scores outside 0–100 invalid. Number of partitions?", ["3", "5", "4", "6"], 1, "<0, Fail, Pass, Distinction, >100."),
    q(D, "EP's main weakness?", ["Too many tests", "It may miss defects at partition boundaries", "Requires code", "Only works for strings"], 1, "Edges."),
    q(D, "Which technique is usually paired with EP?", ["Decision tables only", "Boundary value analysis", "Exploratory only", "Load testing"], 1, "Covers edges."),
    q(D, "An off-by-one bug (> instead of >=) is best caught by?", ["EP mid-range values", "Boundary value analysis", "Smoke testing", "Code review only"], 1, "Edges."),
    q(D, "Does EP handle combinations of conditions well?", ["Yes, perfectly", "Not really — use decision tables", "Only for numbers", "Only with BVA"], 1, "Single inputs."),
    q(D, "If partitions are identified wrongly, what happens?", ["Nothing", "Test selection misses real behaviour differences", "Tests run faster", "More bugs found"], 1, "Garbage in, garbage out."),
    q(D, "EP reduces test count most when?", ["Inputs are tiny", "Input domains are large", "There's one value", "Inputs are boolean only"], 1, "Big domains."),
    q(D, "Which is an advantage of EP for automation?", ["None", "A small, data-driven set of representative values", "Requires no data", "Removes assertions"], 1, "Compact data sets."),
    q(D, "A tester picks 5 values all from the same partition. Problem?", ["None", "Redundant — they test the same behaviour", "Too few", "Perfect coverage"], 1, "Waste."),
    q(D, "EP helps answer which interview question?", ["How do you deploy?", "How many test cases would you write for this field?", "What's your salary?", "What's Java?"], 1, "Classic question."),
    q(D, "Hidden partitions (e.g. internal rule for VIP customers) are found by?", ["Ignoring them", "Asking about business rules and reading requirements closely", "Random clicking", "Load tests"], 1, "Domain knowledge."),
    q(B, "An empty input for a required field is which partition?", ["Valid", "Invalid", "Boundary", "Output"], 1, "Should be rejected."),
    q(C, "Age field 18–65. Tests 10, 30, 70 cover?", ["Only valid", "All three partitions", "Only invalid", "Boundaries"], 1, "One each."),
    q(A, "Testing 'one value per class' is efficient because?", ["Tools require it", "Values within a class are treated the same by the code", "It's random", "It's legally required"], 1, "Shared processing."),
    q(D, "Should EP be your only test design technique?", ["Yes", "No — combine with BVA, decision tables and experience", "Only for APIs", "Only manually"], 1, "Toolbox."),
  ],
};
