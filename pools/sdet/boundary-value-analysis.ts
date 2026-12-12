import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Idea";
const B = "Two-Value vs Three-Value BVA";
const C = "Choosing the Step";
const D = "Worked Example";
const E = "Limits";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "boundary-value-analysis",
  idPrefix: "sdet.bva",
  questions: [
    q(A, "Why does BVA focus on edges?", ["They're easier and quicker to test", "Defects cluster at partition boundaries", "Middle values never contain defects", "Testing standards require edges only"], 1, "Off-by-one errors."),
    q(A, "BVA builds on which technique?", ["Decision tables", "Equivalence partitioning", "State transitions", "Pairwise"], 1, "Find partitions first."),
    q(A, "BVA applies to which data?", ["Unordered sets of options in dropdowns", "Ordered data — numbers, lengths, dates, counts", "Colour and theme choices in the UI only", "Booleans such as checkboxes and toggles"], 1, "Needs order."),
    q(A, "A developer writes if (age > 18) instead of >= 18. Which value exposes it?", ["30", "18", "50", "65"], 1, "Exactly at the boundary."),
    q(A, "Is BVA black-box?", ["No", "Yes", "Only white-box", "Static only"], 1, "Spec-based."),
    q(A, "Free shipping at $50 or more. Most important boundary values?", ["$10 and $100", "$49.99 and $50.00", "$0 and $1000", "$25 and $75"], 1, "Either side of the threshold."),
    q(A, "BVA mainly catches which kind of bug?", ["UI colour and styling problems", "Off-by-one and wrong comparison operators", "Memory leaks under sustained load", "Security holes in input validation"], 1, "Boundary logic."),
    q(A, "Each partition boundary has?", ["No values — it's a line, not a value", "A minimum and/or maximum edge value", "Only a value in the middle of the range", "A set of random values near the edge"], 1, "Edges."),
    q(B, "2-value BVA for 18–65?", ["18, 65", "17, 18, 65, 66", "17, 18, 19, 64, 65, 66", "0, 100"], 1, "Boundary + outside neighbour."),
    q(B, "3-value BVA for 18–65?", ["17, 18, 65, 66", "17, 18, 19, 64, 65, 66", "18, 65", "16, 67"], 1, "Below, on, above each edge."),
    q(B, "How many tests does 2-value BVA give for one closed range?", ["2", "4", "6", "8"], 1, "Two per boundary."),
    q(B, "How many tests does 3-value BVA give for one closed range?", ["4", "6", "3", "8"], 1, "Three per boundary."),
    q(B, "Why use 3-value BVA?", ["It produces fewer tests than 2-value BVA", "More thorough — catches == used for >=", "It runs faster than 2-value BVA", "The test tools require three values"], 1, "Extra neighbour."),
    q(B, "Which bug might 2-value BVA miss but 3-value catch?", ["None — they catch the same bugs", "if (age == 18) instead of age >= 18", "Typos in error messages", "Layout bugs on the form"], 1, "19 would fail."),
    q(B, "In 2-value BVA, values tested at the upper edge of 1–100?", ["99, 100", "100, 101", "50, 100", "1, 100"], 1, "On and just outside."),
    q(B, "In 3-value BVA, values at the lower edge of 1–100?", ["1, 2", "0, 1, 2", "1", "-1, 0"], 1, "Below, on, above."),
    q(B, "Which values are invalid in 2-value BVA for 18–65?", ["18, 65", "17, 66", "19, 64", "30"], 1, "Outside range."),
    q(B, "A range with only a lower bound (≥ 50). 2-value BVA?", ["50", "49, 50", "49, 50, 51, 52", "0, 100"], 1, "One boundary."),
    q(C, "For integers, the BVA step is?", ["0.1", "1", "10", "0.01"], 1, "Nearest integer."),
    q(C, "For money with cents, the step is?", ["$1", "$0.01", "$10", "$0.10"], 1, "Smallest unit."),
    q(C, "Boundary values for 'at least $50.00' with cents?", ["49, 50", "49.99, 50.00", "45, 55", "0, 50"], 1, "Cent precision."),
    q(C, "For string length 3–15, the step is?", ["1 character", "5 characters", "0.5 characters", "1 word"], 0, "Lengths are whole characters, so the step is 1: test 2, 3, 15 and 16 characters."),
    q(C, "For a date range, the step is usually?", ["1 year", "1 day", "1 month", "1 hour always"], 1, "Day granularity."),
    q(C, "Why ask about precision before choosing boundaries?", ["It's only a style preference for testers", "The 'nearest value' depends on storage", "It isn't needed for numeric fields", "To slow the analysis down on purpose"], 1, "Decimal places matter."),
    q(C, "A field stores 2 decimals: 0.00–1.00. Upper 2-value boundaries?", ["1, 2", "1.00, 1.01", "0.99, 1", "0.5, 1.5"], 1, "Step 0.01."),
    q(C, "Dates: valid 1–31 January. Upper 2-value boundaries?", ["30 Jan, 31 Jan", "31 Jan, 1 Feb", "1 Feb, 2 Feb", "15 Jan, 31 Jan"], 1, "On and just outside."),
    q(C, "Hidden boundaries include?", ["None — every limit is in the spec", "Internal limits, e.g. a 255-char DB column", "Only the UI validation rules on forms", "Only the limits listed in the API docs"], 1, "Ask about storage."),
    q(D, "Username 3–15 chars. 2-value BVA lengths?", ["3, 15", "2, 3, 15, 16", "1, 20", "5, 10"], 1, "Edges plus outside."),
    q(D, "Same username. 3-value BVA lengths?", ["2, 3, 15, 16", "2, 3, 4, 14, 15, 16", "3, 15", "1, 2, 3"], 1, "Six lengths."),
    q(D, "Quantity 1–10. Which value is NOT a 2-value boundary?", ["0", "5", "1", "11"], 1, "5 is mid-range."),
    q(D, "Discount for orders $100–$500. 2-value BVA?", ["100.00 and 500.00 only", "99.99, 100.00, 500.00, 500.01", "0.00, 100.00 and 1000.00", "250.00, the middle value"], 1, "Cents step."),
    q(D, "Temperature alert above 38.0°C (one decimal). Boundaries?", ["37, 38", "38.0, 38.1", "30, 40", "38, 39"], 1, "Step 0.1."),
    q(D, "Age 18–65 combined with EP. Good compact set?", ["18, 65 only", "17, 18, 30, 65, 66", "30 only", "1–100"], 1, "Boundaries plus a mid value."),
    q(D, "Password 8–20 chars. Which two lengths should fail in 2-value BVA?", ["8 and 20", "7 and 21", "9 and 19", "10 and 15"], 1, "Outside."),
    q(D, "Items per page 10, 25 or 50 (dropdown). Is BVA useful?", ["Yes — it's very useful for dropdowns", "Not much — discrete options aren't an ordered range", "Only for the middle option, 25", "Only for choices that aren't in the list"], 1, "Use EP instead."),
    q(D, "File size max 5MB. Boundary values?", ["1MB and 10MB files", "5MB exactly and just over 5MB", "A 0MB file, and only that", "2MB and 3MB files"], 1, "At and above limit."),
    q(D, "Credit limit up to $10,000. Upper 2-value boundaries?", ["9,000 and 11,000", "10,000.00 and 10,000.01", "5,000 and 10,000", "0 and 10,000"], 1, "Edge and one cent over."),
    q(D, "A loop processes 1–100 records. Boundary tests?", ["50", "0, 1, 100, 101", "10, 20", "1000"], 1, "Edges of the count."),
    q(E, "BVA is not useful for?", ["Numeric ranges like age", "Unordered sets like colours", "String lengths like names", "Dates like birthdays"], 1, "No order."),
    q(E, "Which technique handles combinations of conditions?", ["Boundary value analysis", "Decision tables", "Equivalence partitioning", "Smoke testing"], 1, "Multi-condition rules."),
    q(E, "Does BVA replace EP?", ["Yes", "No — it complements EP", "Only for strings", "Only in Agile"], 1, "Use together."),
    q(E, "A UI allows 50 chars but the DB column is 40. What's the real boundary to test?", ["50 and 51 only, from the UI", "40/41 too — the hidden limit", "Just 1, the minimum length", "100, double the UI limit"], 1, "Hidden boundary."),
    q(E, "BVA tests can be heavy when?", ["When there's only a single numeric field", "Many fields, each with boundaries, combined", "When the fields are all booleans or toggles", "Never — BVA test sets always stay small"], 1, "Combinatorial growth."),
    q(E, "Leap years and month ends are?", ["Not boundaries at all", "Date boundaries worth testing", "Only relevant to the UI", "Irrelevant to testing"], 1, "Calendar edges."),
    q(E, "Maximum integer values (e.g. Integer.MAX_VALUE) matter because?", ["They don't matter in Java at all", "Overflow bugs appear at type limits", "They make the code run slowly", "They only matter in C programs"], 1, "Type boundaries."),
    q(E, "Who should confirm intended boundary behaviour (inclusive vs exclusive)?", ["Nobody — testers decide", "The business/requirements owner", "The tester, alone", "The compiler"], 1, "Ambiguity is a requirement defect."),
    q(A, "'Between 1 and 10' — what should you clarify?", ["Nothing — the range is already clear", "Whether 1 and 10 are inclusive", "The font used to display it", "The colour of the input field"], 1, "Inclusive vs exclusive."),
    q(B, "Which is the 2-value BVA set for an exclusive range 0 < x < 10 (integers)?", ["0, 10", "0, 1, 9, 10", "1, 9", "-1, 11"], 1, "Valid edges 1 and 9; invalid 0 and 10."),
    q(D, "Max 3 login attempts before lock. Boundary attempts to test?", ["1 only", "3 and 4", "10", "0 only"], 1, "At and just over the limit."),
    q(E, "Why is BVA good for automation?", ["It isn't suited to automation at all", "Small, precise data sets that run fast", "It needs no assertions to be useful", "It replaces the need for unit tests"], 1, "Data-driven."),
  ],
};
