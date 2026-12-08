import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Verification — Building It Right";
const B = "Validation — Building the Right Thing";
const C = "The V-Model";
const D = "Quick Comparison";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "verification-and-validation",
  idPrefix: "sdet.vv",
  questions: [
    q(A, "Verification answers which question?", ["Are we building the right product?", "Are we building the product right?", "Is it fast?", "Is it cheap?"], 1, "Conformance to spec."),
    q(A, "Which activity is verification?", ["UAT", "A design review", "Beta testing", "Usability study"], 1, "Static check against spec."),
    q(A, "Is verification mostly static or dynamic?", ["Dynamic", "Static", "Neither", "Only automated"], 1, "Reviews, inspections, analysis."),
    q(A, "When does verification happen?", ["Only after release", "Throughout development, phase by phase", "Only in UAT", "Never"], 1, "Continuous."),
    q(A, "A code review checking adherence to coding standards is?", ["Validation", "Verification", "UAT", "Beta"], 1, "Building it right."),
    q(A, "Walkthroughs and inspections are examples of?", ["Validation", "Verification", "Load testing", "Exploratory testing"], 1, "Static reviews."),
    q(A, "Static analysis tools perform?", ["Validation", "Verification", "UAT", "Acceptance"], 1, "No execution."),
    q(A, "Who usually performs verification?", ["Only end users", "The project team — developers, testers, architects", "Customers only", "Auditors only"], 1, "Internal."),
    q(A, "Checking a design document against the requirements specification is?", ["Validation", "Verification", "UAT", "Beta"], 1, "Phase output vs input."),
    q(A, "What is the main benefit of verification?", ["Proves user satisfaction", "Catches defects early before they propagate", "Replaces testing", "Speeds deployment"], 1, "Cheaper fixes."),
    q(A, "Verification is primarily focused on?", ["The product's usefulness", "The process and artifacts", "Marketing", "Sales"], 1, "Process-oriented."),
    q(A, "Reviewing test cases against requirements before execution is?", ["Validation", "Verification", "Beta", "Production monitoring"], 1, "Static artifact check."),
    q(B, "Validation answers which question?", ["Are we building the product right?", "Are we building the right product?", "Is the code formatted?", "Is the build green?"], 1, "Meets real needs."),
    q(B, "Which activity is validation?", ["Code inspection", "User acceptance testing", "Requirements review", "Linting"], 1, "Users try the product."),
    q(B, "Is validation mostly static or dynamic?", ["Static", "Dynamic — executing the software", "Neither", "Only paperwork"], 1, "Running it."),
    q(B, "Who is usually involved in validation?", ["Only compilers", "End users and business stakeholders", "Only developers", "Nobody"], 1, "The people with the need."),
    q(B, "Beta testing is a form of?", ["Verification", "Validation", "Static analysis", "Inspection"], 1, "Real users, real use."),
    q(B, "Usability testing with real users is?", ["Verification", "Validation", "Inspection", "Static"], 1, "Does it meet needs?"),
    q(B, "When does most validation occur?", ["Before requirements", "Later, once there's working software", "Never", "Only during design"], 1, "Needs a product."),
    q(B, "Users say the app works but doesn't solve their problem. Which failed?", ["Verification", "Validation", "Compilation", "Deployment"], 1, "Wrong product."),
    q(B, "System testing against business scenarios contributes to?", ["Verification only", "Validation", "Neither", "Static testing"], 1, "Dynamic checks of fitness."),
    q(B, "Validation is primarily focused on?", ["The process", "The product and its fitness for use", "Code style", "Documentation format"], 1, "Product-oriented."),
    q(B, "A prototype shown to customers for feedback is?", ["Verification", "Early validation", "Inspection", "Static analysis"], 1, "Checks direction early."),
    q(C, "What does the V-model pair?", ["Developers with testers", "Each development phase with a corresponding test level", "Bugs with fixes", "Sprints with releases"], 1, "Left side ↔ right side."),
    q(C, "In the V-model, requirements pair with which test level?", ["Unit", "Acceptance testing", "Integration", "Static"], 1, "Top of the V."),
    q(C, "Detailed (module) design pairs with?", ["Acceptance", "Unit testing", "System", "Beta"], 1, "Bottom of the V."),
    q(C, "System design pairs with?", ["Unit testing", "System testing", "UAT", "Smoke testing"], 1, "Whole system."),
    q(C, "Architecture/high-level design pairs with?", ["UAT", "Integration testing", "Unit testing", "Load testing"], 1, "How components connect."),
    q(C, "What's at the bottom point of the V?", ["Requirements", "Coding", "UAT", "Release"], 1, "Implementation."),
    q(C, "When should acceptance test planning start in the V-model?", ["After coding", "As soon as requirements are defined", "After system testing", "After release"], 1, "Plan early."),
    q(C, "The left side of the V mainly involves?", ["Validation", "Verification activities like reviews", "Production monitoring", "Beta testing"], 1, "Spec-checking."),
    q(C, "The right side of the V mainly involves?", ["Writing requirements", "Executing tests (validation at higher levels)", "Design only", "Coding"], 1, "Dynamic testing."),
    q(C, "A key message of the V-model is?", ["Test only at the end", "Testing is planned early, alongside each development phase", "Skip unit tests", "No documentation"], 1, "Early test planning."),
    q(C, "A weakness of a strict V-model?", ["Too flexible", "It's rigid — late changes are costly", "No testing", "No requirements"], 1, "Sequential like waterfall."),
    q(D, "Which pair is correct?", ["Verification: dynamic; Validation: static", "Verification: static; Validation: dynamic", "Both static", "Both dynamic"], 1, "Typical split."),
    q(D, "Can a product pass verification but fail validation?", ["No", "Yes — if the requirements themselves were wrong", "Only in Agile", "Only for APIs"], 1, "Built right, wrong thing."),
    q(D, "'Does it match the spec?' belongs to?", ["Validation", "Verification", "UAT", "Beta"], 1, "Conformance."),
    q(D, "'Does it meet the user's need?' belongs to?", ["Verification", "Validation", "Inspection", "Linting"], 1, "Fitness."),
    q(D, "Which finds defects before code is executed?", ["Validation", "Verification", "Beta", "UAT"], 1, "Static."),
    q(D, "Unit tests checking a method matches its design are mainly?", ["Validation", "Verification", "UAT", "Beta"], 1, "Conformance to detailed design."),
    q(D, "Which is cheaper per defect found?", ["Late validation", "Early verification", "Production incidents", "They're equal"], 1, "Earlier is cheaper."),
    q(D, "Do you need both verification and validation?", ["No, one is enough", "Yes — they catch different kinds of problems", "Only verification", "Only validation"], 1, "Complementary."),
    q(D, "An inspection of the requirements document is an example of?", ["Validation", "Verification", "UAT", "Load testing"], 1, "Static review."),
    q(D, "Running the app with customers in a pilot is?", ["Verification", "Validation", "Inspection", "Static analysis"], 1, "Real-world fitness."),
    q(D, "Which mnemonic fits?", ["Verification = right product", "Verification = product right; Validation = right product", "Validation = product right", "They mean the same"], 1, "Classic Boehm definitions."),
    q(D, "Verification outputs are typically?", ["User satisfaction surveys", "Review records, defect logs from inspections", "Revenue figures", "Production logs"], 1, "Review evidence."),
    q(D, "Validation outputs are typically?", ["Inspection checklists", "Test results and acceptance sign-off", "Code style reports", "Design docs"], 1, "Execution evidence."),
    q(D, "A contract requires 'the system shall export to CSV'. Checking the export button exists per spec is?", ["Validation", "Verification", "Beta", "UAT"], 1, "Spec conformance."),
    q(D, "Users confirm the CSV opens correctly in their reporting tool. That's?", ["Verification", "Validation", "Inspection", "Linting"], 1, "Real-use fitness."),
    q(D, "QA participating in requirement reviews mainly supports?", ["Validation only", "Verification (and earlier validation of intent)", "Deployment", "Monitoring"], 1, "Shift-left."),
  ],
};
