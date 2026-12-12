import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Structure";
const B = "Building One";
const C = "Collapsing Rules";
const D = "When to Use Them";

const TABLE = `Conditions          R1  R2  R3  R4
Valid card?          T   T   F   F
Sufficient funds?    T   F   T   F
------------------------------------
Approve payment      X
Decline: funds           X
Decline: card                X   X`;

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "decision-tables",
  idPrefix: "sdet.dt",
  questions: [
    q(A, "What are the rows of a decision table?", ["Testers and their assignments", "Conditions and actions", "Builds and their versions", "Defects and their status"], 1, "Inputs and outputs."),
    q(A, "What does each column (rule) represent?", ["One tester's set of assigned cases", "One combination of conditions and its actions", "One section of the requirements document", "One build of the system under test"], 1, "A rule."),
    q(A, "How many rules in a full table with 3 binary conditions?", ["3", "8", "6", "9"], 1, "2^3."),
    q(A, "How many rules with 4 binary conditions?", ["8", "16", "4", "12"], 1, "2^4."),
    q(A, "How many rules with 2 binary conditions?", ["2", "4", "3", "6"], 1, "2^2."),
    q(A, "Each rule usually becomes?", ["A defect to be logged", "At least one test case", "A new requirement", "A release candidate"], 1, "Rule → test."),
    q(A, "Conditions are?", ["The outputs the system produces", "Inputs or circumstances affecting the outcome", "The testers assigned to the feature", "The tools used to run the tests"], 1, "Causes."),
    q(A, "Actions are?", ["The inputs to the system", "Outcomes the system should produce", "The requirements for the system", "The defects that were found"], 1, "Effects."),
    q(A, "In the table, what happens when card valid = T and funds = F?", ["Approve", "Decline: funds", "Decline: card", "Nothing"], 1, "Rule R2.", TABLE),
    q(A, "In the table, which rule approves payment?", ["R2", "R1", "R3", "R4"], 1, "Both conditions true.", TABLE),
    q(A, "A condition with 3 possible values and another with 2. Full combinations?", ["5", "6", "3", "8"], 1, "3 × 2."),
    q(A, "Decision tables are a ___ technique.", ["White-box", "Black-box", "Static", "Performance"], 1, "Spec-based."),
    q(B, "First step when building a decision table?", ["Write the test cases for each rule", "List the conditions and their values", "Count the possible actions for the rules", "Collapse the rules that look similar"], 1, "Identify inputs."),
    q(B, "After listing conditions, you?", ["Release the table to the team", "Work out the number of combinations", "Delete any unneeded conditions", "Start writing the test code"], 1, "2^n."),
    q(B, "How are condition rows filled systematically for binary conditions?", ["Fill them in at random to avoid bias", "Alternate T/F, halving the block size each row", "Set every value in the first rows to T", "Set every value in the last rows to F"], 1, "Covers all combos."),
    q(B, "Where do the actions for each rule come from?", ["The tester's best guess", "The requirements / business rules", "The tester's own preference", "The current database contents"], 1, "Spec."),
    q(B, "You can't find the expected action for one rule in the requirements. That's?", ["Fine — pick a sensible action", "A gap in the requirements — raise it", "A bug in the code to log", "A bug in the test design"], 1, "Ambiguity exposed."),
    q(B, "Two rules with identical conditions but different actions indicate?", ["A correct, complete table", "A contradiction in the rules", "A sign rules can be collapsed", "Full coverage of the rules"], 1, "Inconsistent requirements."),
    q(B, "Loan: good credit? stable income? existing debt? Full table rules?", ["3", "8", "6", "4"], 1, "Three binary conditions."),
    q(B, "Insurance: student? smoker? Full table rules?", ["2", "4", "3", "8"], 1, "Two binary conditions."),
    q(B, "Login: valid username? valid password? account locked? Rules?", ["4", "8", "3", "6"], 1, "2^3."),
    q(B, "After filling actions, the next step is?", ["Delete it and start testing", "Simplify (collapse) and derive tests", "Ship the table to the client", "Add random extra conditions"], 1, "Optimise then test."),
    q(C, "What does '–' (don't care) mean in a rule?", ["The value hasn't been decided yet", "It doesn't affect the outcome in this rule", "The condition must be false here", "The condition must be true here"], 1, "Irrelevant."),
    q(C, "In the table, which rules can be collapsed?", ["R1 and R2", "R3 and R4", "R1 and R4", "None"], 1, "Invalid card declines regardless of funds.", TABLE),
    q(C, "After collapsing R3 and R4, how many rules remain?", ["4", "3", "2", "1"], 1, "R1, R2, R3/4.", TABLE),
    q(C, "Why collapse rules?", ["To deliberately reduce the coverage", "Fewer tests without losing distinct behaviours", "To introduce extra rules for edge cases", "Because the test tools require it"], 1, "Efficiency."),
    q(C, "When can two rules be merged?", ["Always, if they're next to each other", "Same actions, differing in only one condition", "Never — every rule must stay", "Whenever they're adjacent columns"], 1, "Merge rule."),
    q(C, "A collapsed table is called?", ["A full, complete table", "A reduced/optimised table", "An expanded matrix", "A traceability matrix"], 1, "Simplified."),
    q(C, "Risk of collapsing too aggressively?", ["None — collapsing is always safe", "Missing a combination where the condition matters", "More tests to run than the full table", "Slower test runs than before collapsing"], 1, "Verify assumptions."),
    q(C, "If account locked = T always shows 'Locked', the other conditions in that rule are?", ["T", "Don't care (–)", "F", "Required"], 1, "Outcome fixed."),
    q(D, "Decision tables suit?", ["Single numeric input fields with ranges", "Business rules with several interacting conditions", "UI colour and layout checks across pages", "Load and stress tests at peak volumes"], 1, "Combinations."),
    q(D, "Which technique handles one ordered input best?", ["Decision tables", "EP and BVA", "Pairwise", "State transition"], 1, "Single inputs."),
    q(D, "Which technique handles sequences of events?", ["Decision tables", "State transition testing", "Boundary value analysis", "Equivalence partitioning"], 1, "States and transitions."),
    q(D, "Pricing with membership, coupon and order size is a good fit for?", ["BVA only", "Decision tables", "Smoke tests", "Load tests"], 1, "Multiple conditions."),
    q(D, "Why are decision tables good for talking with product owners?", ["They look colourful in documents", "They make ambiguity and missing rules visible", "They're always short to read", "They contain the implementation code"], 1, "Communication."),
    q(D, "A downside of full decision tables?", ["Too few tests are produced", "Size explodes with conditions (2^n)", "There's no coverage measure", "They can't be automated"], 1, "Combinatorial growth."),
    q(D, "With 10 binary conditions, full rules?", ["20", "1024", "100", "512"], 1, "2^10."),
    q(D, "When a table becomes huge, what helps?", ["Give up on decision tables for that feature", "Collapse rules, split tables, or use pairwise", "Add more conditions to clarify each rule", "Test a random selection of the rules"], 1, "Manage size."),
    q(D, "Decision table tests are well suited to?", ["Manual runs typed in by hand only", "Data-driven automation, one row per rule", "Load testing at peak volumes", "Static analysis of the source code"], 1, "Parameterised tests."),
    q(D, "Permissions: role (admin/user) × resource owner (yes/no). Rules?", ["2", "4", "3", "8"], 1, "2 × 2."),
    q(D, "Which tool format fits decision table data?", ["A PDF export of the table", "CSV or Examples tables in data-driven tests", "Screenshots of the table in a wiki", "Emails with the table attached as a file"], 1, "Tabular data."),
    q(A, "Limited-entry decision tables use?", ["Numeric values for each condition", "Only Y/N (T/F) condition values", "Free-text values for conditions", "Ranges of values for conditions"], 1, "Binary entries."),
    q(A, "Extended-entry tables use?", ["Only T/F values for each condition", "Several values per condition (e.g. ranges)", "No conditions — only actions", "No actions — only conditions"], 1, "Richer values."),
    q(B, "Rule: discount if member AND order ≥ $100. Member = T, order ≥ $100 = F. Action?", ["Discount", "No discount", "Error", "Double discount"], 1, "AND requires both."),
    q(B, "Rule: free shipping if member OR order ≥ $50. Member = F, order ≥ $50 = T. Action?", ["No free shipping", "Free shipping", "Error", "Discount"], 1, "OR needs one."),
    q(B, "Same OR rule. Both F. Action?", ["Free shipping", "No free shipping", "Error", "Discount"], 1, "Neither true."),
    q(C, "OR rule above: when member = T, order size is?", ["Required", "Don't care", "False", "True"], 1, "Member alone qualifies."),
    q(D, "Decision tables are also called?", ["Bug tables", "Cause–effect tables", "Load tables", "RTMs"], 1, "Causes → effects."),
    q(D, "Cause–effect graphing relates to decision tables how?", ["They're unrelated techniques", "Graphs are turned into decision tables for tests", "Graphs replace decision tables completely", "Graphs are only used for UI tests"], 1, "Related technique."),
    q(A, "In the table, what does R3 test?", ["A valid card with insufficient funds", "Invalid card, sufficient funds → decline: card", "A valid card that gets approved", "Nothing — R3 is unused"], 1, "Card check wins.", TABLE),
  ],
};
