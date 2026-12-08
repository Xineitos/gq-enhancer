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
    q(A, "What are the rows of a decision table?", ["Testers", "Conditions and actions", "Builds", "Defects"], 1, "Inputs and outputs."),
    q(A, "What does each column (rule) represent?", ["A tester", "One combination of condition values and its resulting actions", "A requirement doc", "A build"], 1, "A rule."),
    q(A, "How many rules in a full table with 3 binary conditions?", ["3", "8", "6", "9"], 1, "2^3."),
    q(A, "How many rules with 4 binary conditions?", ["8", "16", "4", "12"], 1, "2^4."),
    q(A, "How many rules with 2 binary conditions?", ["2", "4", "3", "6"], 1, "2^2."),
    q(A, "Each rule usually becomes?", ["A defect", "At least one test case", "A requirement", "A release"], 1, "Rule → test."),
    q(A, "Conditions are?", ["Outputs", "Inputs or circumstances that affect the outcome", "Testers", "Tools"], 1, "Causes."),
    q(A, "Actions are?", ["Inputs", "Outcomes the system should produce", "Requirements", "Defects"], 1, "Effects."),
    q(A, "In the table, what happens when card valid = T and funds = F?", ["Approve", "Decline: funds", "Decline: card", "Nothing"], 1, "Rule R2.", TABLE),
    q(A, "In the table, which rule approves payment?", ["R2", "R1", "R3", "R4"], 1, "Both conditions true.", TABLE),
    q(A, "A condition with 3 possible values and another with 2. Full combinations?", ["5", "6", "3", "8"], 1, "3 × 2."),
    q(A, "Decision tables are a ___ technique.", ["White-box", "Black-box", "Static", "Performance"], 1, "Spec-based."),
    q(B, "First step when building a decision table?", ["Write tests", "List the conditions and their possible values", "Count actions", "Collapse rules"], 1, "Identify inputs."),
    q(B, "After listing conditions, you?", ["Release", "Calculate the number of combinations", "Delete conditions", "Write code"], 1, "2^n."),
    q(B, "How are condition rows filled systematically for binary conditions?", ["Randomly", "Alternate T/F patterns, halving the block size each row", "All T", "All F"], 1, "Covers all combos."),
    q(B, "Where do the actions for each rule come from?", ["Guessing", "The requirements / business rules", "The tester's preference", "The database"], 1, "Spec."),
    q(B, "You can't find the expected action for one rule in the requirements. That's?", ["Fine", "A gap in the requirements — raise it", "A code bug", "A test bug"], 1, "Ambiguity exposed."),
    q(B, "Two rules with identical conditions but different actions indicate?", ["Correct table", "A contradiction in the rules", "Collapsing", "Coverage"], 1, "Inconsistent requirements."),
    q(B, "Loan: good credit? stable income? existing debt? Full table rules?", ["3", "8", "6", "4"], 1, "Three binary conditions."),
    q(B, "Insurance: student? smoker? Full table rules?", ["2", "4", "3", "8"], 1, "Two binary conditions."),
    q(B, "Login: valid username? valid password? account locked? Rules?", ["4", "8", "3", "6"], 1, "2^3."),
    q(B, "After filling actions, the next step is?", ["Delete it", "Simplify (collapse) and derive tests", "Ship", "Add random conditions"], 1, "Optimise then test."),
    q(C, "What does '–' (don't care) mean in a rule?", ["Unknown", "That condition doesn't affect the outcome in this rule", "False", "True"], 1, "Irrelevant."),
    q(C, "In the table, which rules can be collapsed?", ["R1 and R2", "R3 and R4", "R1 and R4", "None"], 1, "Invalid card declines regardless of funds.", TABLE),
    q(C, "After collapsing R3 and R4, how many rules remain?", ["4", "3", "2", "1"], 1, "R1, R2, R3/4.", TABLE),
    q(C, "Why collapse rules?", ["To lose coverage", "Reduce test count without losing distinct behaviours", "To add bugs", "Required by tools"], 1, "Efficiency."),
    q(C, "When can two rules be merged?", ["Always", "When they have the same actions and differ in only one condition", "Never", "When they're adjacent"], 1, "Merge rule."),
    q(C, "A collapsed table is called?", ["Full table", "Reduced/limited-entry optimised table", "Matrix", "RTM"], 1, "Simplified."),
    q(C, "Risk of collapsing too aggressively?", ["None", "Missing a combination where the condition actually matters", "More tests", "Slower"], 1, "Verify assumptions."),
    q(C, "If account locked = T always shows 'Locked', the other conditions in that rule are?", ["T", "Don't care (–)", "F", "Required"], 1, "Outcome fixed."),
    q(D, "Decision tables suit?", ["Single numeric fields", "Business rules with multiple interacting conditions", "UI colour", "Load tests"], 1, "Combinations."),
    q(D, "Which technique handles one ordered input best?", ["Decision tables", "EP and BVA", "Pairwise", "State transition"], 1, "Single inputs."),
    q(D, "Which technique handles sequences of events?", ["Decision tables", "State transition testing", "BVA", "EP"], 1, "States and transitions."),
    q(D, "Pricing with membership, coupon and order size is a good fit for?", ["BVA only", "Decision tables", "Smoke tests", "Load tests"], 1, "Multiple conditions."),
    q(D, "Why are decision tables good for talking with product owners?", ["They're colourful", "They make ambiguity and missing rules visible", "They're short", "They contain code"], 1, "Communication."),
    q(D, "A downside of full decision tables?", ["Too few tests", "Size explodes with many conditions (2^n)", "No coverage", "Can't be automated"], 1, "Combinatorial growth."),
    q(D, "With 10 binary conditions, full rules?", ["20", "1024", "100", "512"], 1, "2^10."),
    q(D, "When a table becomes huge, what helps?", ["Give up", "Collapse rules, split into smaller tables, or use pairwise testing", "Add conditions", "Test randomly"], 1, "Manage size."),
    q(D, "Decision table tests are well suited to?", ["Hand-typed only", "Data-driven automation (one row per rule)", "Load testing", "Static analysis"], 1, "Parameterised tests."),
    q(D, "Permissions: role (admin/user) × resource owner (yes/no). Rules?", ["2", "4", "3", "8"], 1, "2 × 2."),
    q(D, "Which tool format fits decision table data?", ["PDF", "CSV/Examples tables in data-driven tests", "Screenshots", "Emails"], 1, "Tabular data."),
    q(A, "Limited-entry decision tables use?", ["Numbers", "Only Y/N (T/F) condition values", "Text", "Ranges"], 1, "Binary entries."),
    q(A, "Extended-entry tables use?", ["Only T/F", "Multiple values per condition (e.g. ranges)", "No conditions", "No actions"], 1, "Richer values."),
    q(B, "Rule: discount if member AND order ≥ $100. Member = T, order ≥ $100 = F. Action?", ["Discount", "No discount", "Error", "Double discount"], 1, "AND requires both."),
    q(B, "Rule: free shipping if member OR order ≥ $50. Member = F, order ≥ $50 = T. Action?", ["No free shipping", "Free shipping", "Error", "Discount"], 1, "OR needs one."),
    q(B, "Same OR rule. Both F. Action?", ["Free shipping", "No free shipping", "Error", "Discount"], 1, "Neither true."),
    q(C, "OR rule above: when member = T, order size is?", ["Required", "Don't care", "False", "True"], 1, "Member alone qualifies."),
    q(D, "Decision tables are also called?", ["Bug tables", "Cause–effect tables", "Load tables", "RTMs"], 1, "Causes → effects."),
    q(D, "Cause–effect graphing relates to decision tables how?", ["Unrelated", "Graphs are converted into decision tables to derive tests", "Replaces them", "Only for UI"], 1, "Related technique."),
    q(A, "In the table, what does R3 test?", ["Valid card, no funds", "Invalid card, sufficient funds → decline: card", "Approval", "Nothing"], 1, "Card check wins.", TABLE),
  ],
};
