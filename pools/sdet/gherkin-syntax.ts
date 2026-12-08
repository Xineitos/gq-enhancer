import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Feature, Scenario and Steps";
const B = "Background";
const C = "Scenario Outline and Examples";
const D = "Data Tables, Doc Strings and Comments";
const E = "Writing Good Gherkin";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "gherkin-syntax",
  idPrefix: "sdet.gherkin",
  questions: [
    q(A, "What is Gherkin?", ["A Java library", "A plain-language syntax for writing BDD scenarios", "A test runner", "A database"], 1, "Business-readable specs."),
    q(A, "Which file extension holds Gherkin?", [".gherkin", ".feature", ".bdd", ".story"], 1, "Feature files."),
    q(A, "What keyword starts a feature file?", ["Scenario:", "Feature:", "Given", "Story:"], 1, "Top-level keyword."),
    q(A, "What does Given describe?", ["The action", "The context or preconditions", "The outcome", "A comment"], 1, "Initial state."),
    q(A, "What does When describe?", ["The context", "The action or event", "The outcome", "Tags"], 1, "Trigger."),
    q(A, "What does Then describe?", ["Setup", "The expected outcome", "The action", "Data"], 1, "Assertion."),
    q(A, "What do And and But do?", ["Start new scenarios", "Continue the previous step type", "Add comments", "Create tags"], 1, "Readability."),
    q(A, "How many behaviours should one scenario test?", ["Many", "One", "Exactly three", "None"], 1, "Focused."),
    q(A, "Should scenarios depend on each other?", ["Yes", "No — each should be independent", "Only in order", "Only with tags"], 1, "Isolation."),
    q(A, "Which keyword is a synonym for Scenario?", ["Case", "Example", "Test", "Spec"], 1, "Example:."),
    q(A, "Does the step keyword (Given/When/Then) affect step matching?", ["Yes", "No — only the step text is matched", "Only Then", "Only Given"], 1, "Keyword ignored for matching."),
    q(A, "What follows Feature: on the next lines?", ["Code", "An optional free-text description", "Steps", "Tags only"], 1, "Description."),
    q(B, "What is Background used for?", ["Tags", "Given steps shared by every scenario in a feature", "Examples", "Hooks"], 1, "Common context."),
    q(B, "When does Background run?", ["Once per feature", "Before each scenario", "After each scenario", "Once per run"], 1, "Each scenario."),
    q(B, "Only two of five scenarios need a step. Should it go in Background?", ["Yes", "No — Background is for steps all scenarios need", "Always", "Only with tags"], 1, "Keep it relevant."),
    q(B, "How many Background sections per feature (or Rule)?", ["Unlimited", "One", "Two", "Zero always"], 1, "One per level."),
    q(B, "Which step types belong in Background?", ["Then", "Given (context)", "When only", "Examples"], 1, "Context."),
    q(B, "A long Background hurts because?", ["Slower parsing", "Readers lose context of what each scenario actually tests", "Not allowed", "Breaks tags"], 1, "Keep it short."),
    q(B, "Background vs Before hook?", ["Same", "Background is visible business context; hooks are technical setup in code", "Hooks are in Gherkin", "Background is code"], 1, "Visibility."),
    q(C, "What is a Scenario Outline for?", ["Comments", "Running the same steps with different data", "Tagging", "Hooks"], 1, "Data-driven."),
    q(C, "How are placeholders written in a Scenario Outline?", ["{name}", "<name>", "$name", "[name]"], 1, "Angle brackets."),
    q(C, "Where do placeholder values come from?", ["Hooks", "The Examples table", "Background", "Tags"], 1, "Rows."),
    q(C, "How many times does an outline run with 4 Examples rows?", ["1", "4", "5", "0"], 1, "Once per row."),
    q(C, "Can an outline have several Examples blocks?", ["No", "Yes, each optionally tagged", "Only two", "Only one"], 1, "Grouped data."),
    q(C, "Synonym for Scenario Outline?", ["Scenario List", "Scenario Template", "Data Scenario", "Multi Scenario"], 1, "Template."),
    q(C, "What does the first row of an Examples table contain?", ["Data", "Column headers matching placeholder names", "Tags", "Comments"], 1, "Header row."),
    q(C, "Why use an outline instead of copying scenarios?", ["Required", "Avoids duplication when only data changes", "Faster execution", "Needed for tags"], 1, "DRY."),
    q(C, "What does this produce?", ["1 scenario", "2 scenario runs", "3 runs", "Error"], 1, "Two data rows.", `Scenario Outline: Login
  When I sign in as "<user>"
  Examples:
    | user  |
    | ana   |
    | bob   |`),
    q(D, "What is a data table in Gherkin?", ["A database", "A table under a step passing structured data to that step", "Examples", "A tag"], 1, "Step argument."),
    q(D, "Data table vs Examples?", ["Same", "Data table feeds one step; Examples repeat the whole scenario per row", "Examples feed one step", "No difference"], 1, "Scope."),
    q(D, "What is a doc string?", ["A comment", "A multi-line text block passed to a step, between \"\"\" lines", "A tag", "A table"], 1, "Big text."),
    q(D, "Good use for a doc string?", ["Tags", "A JSON request body", "A single number", "Scenario names"], 1, "Multi-line content."),
    q(D, "How do you write a comment in Gherkin?", ["// comment", "# comment", "/* comment */", "-- comment"], 1, "Hash."),
    q(D, "What does Rule: do (Gherkin 6+)?", ["Defines a hook", "Groups scenarios under a business rule", "Defines tags", "Runs code"], 1, "Structure."),
    q(D, "Which keywords are valid in Gherkin?", ["Assume, Act, Assert", "Feature, Rule, Background, Scenario, Scenario Outline, Examples, Given, When, Then, And, But", "Setup, Test, Teardown", "Before, After"], 1, "Keyword set."),
    q(D, "Can Gherkin be written in languages other than English?", ["No", "Yes — Gherkin supports many spoken languages", "Only French", "Only via plugins"], 1, "# language: header."),
    q(D, "The '* ' bullet can replace?", ["Feature", "Any step keyword", "Examples", "Tags"], 1, "Asterisk steps."),
    q(E, "Which step is declarative?", ["When I click #email and type ana", "When Ana signs in", "When I press TAB", "When I scroll 200px"], 1, "Describe intent."),
    q(E, "Why avoid imperative UI steps?", ["Not allowed", "They're brittle and hard for stakeholders to read", "Too fast", "Required"], 1, "Implementation details."),
    q(E, "How many When steps should a scenario ideally have?", ["Many", "One", "Zero", "Three"], 1, "One action."),
    q(E, "What language should scenarios use?", ["Technical jargon", "Business/domain language", "SQL", "Java"], 1, "Ubiquitous language."),
    q(E, "Concrete example data is preferred because?", ["Shorter", "It makes behaviour specific and testable", "Required", "Faster"], 1, "Specification by example."),
    q(E, "A scenario with 25 steps likely?", ["Is ideal", "Tests too much or includes needless detail", "Is required", "Runs faster"], 1, "Keep it focused."),
    q(E, "Who should be able to read Gherkin scenarios?", ["Only developers", "Business stakeholders, testers and developers", "Only testers", "Only compilers"], 1, "Shared understanding."),
    q(E, "Then steps should verify?", ["Internal database rows always", "Observable outcomes for the user or system", "Nothing", "UI coordinates"], 1, "Outcomes."),
    q(E, "Is 'Given I am on the login page And I enter my email And I enter my password And I click Sign in' good?", ["Yes", "Too imperative — prefer 'Given I am signed in'", "Perfect", "Required"], 1, "Collapse mechanics."),
    q(E, "The 'three amigos' practice brings together?", ["Three testers", "Business, development and testing to discuss examples", "Three managers", "Three tools"], 1, "Collaborative discovery."),
    q(E, "Scenario titles should?", ["Be vague", "Describe the specific behaviour, e.g. 'Locked account cannot sign in'", "Be numbers", "Be empty"], 1, "Clear intent."),
    q(A, "Is Gherkin executable by itself?", ["Yes", "No — steps need step definitions in code", "Only Given", "Only in IDEs"], 1, "Glue code required."),
    q(C, "A placeholder <email> with an empty cell in Examples passes?", ["null always", "An empty string", "Error", "The header text"], 1, "Empty value."),
  ],
};
