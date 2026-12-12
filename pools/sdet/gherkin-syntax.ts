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
    q(A, "What is Gherkin?", ["A Java library for test assertions", "A plain-language syntax for BDD scenarios", "A test runner that executes JUnit tests", "A database for storing test results"], 1, "Business-readable specs."),
    q(A, "Which file extension holds Gherkin?", [".gherkin", ".feature", ".bdd", ".story"], 1, "Feature files."),
    q(A, "What keyword starts a feature file?", ["Scenario:", "Feature:", "Given", "Story:"], 1, "Top-level keyword."),
    q(A, "What does Given describe?", ["The action the user takes", "The context or preconditions", "The outcome that's expected", "A comment for the reader"], 1, "Initial state."),
    q(A, "What does When describe?", ["The context", "The action or event", "The outcome", "Tags"], 1, "Trigger."),
    q(A, "What does Then describe?", ["The setup before the action", "The expected outcome", "The action the user takes", "The data the step uses"], 1, "Assertion."),
    q(A, "What do And and But do?", ["Start a new scenario block", "Continue the previous step type", "Add a comment to a step", "Create a tag for the step"], 1, "Readability."),
    q(A, "How many behaviours should one scenario test?", ["Many", "One", "Exactly three", "None"], 1, "Focused."),
    q(A, "Should scenarios depend on each other?", ["Yes — they should build on each other", "No — each should be independent", "Only when run in a set order", "Only when they share tags"], 1, "Isolation."),
    q(A, "Which keyword is a synonym for Scenario?", ["Case", "Example", "Test", "Spec"], 1, "Example:."),
    q(A, "Does the step keyword (Given/When/Then) affect step matching?", ["Yes — Given only matches Given steps", "No — only the step text is matched", "Only Then steps are matched strictly", "Only Given steps are matched strictly"], 1, "Keyword ignored for matching."),
    q(A, "What follows Feature: on the next lines?", ["Code for the step definitions", "An optional free-text description", "The first scenario's steps", "Tags for the whole feature"], 1, "Description."),
    q(B, "What is Background used for?", ["Applying tags to every scenario", "Given steps shared by every scenario", "Examples shared by every outline", "Hooks that run before each scenario"], 1, "Common context."),
    q(B, "When does Background run?", ["Once per feature", "Before each scenario", "After each scenario", "Once per run"], 1, "Each scenario."),
    q(B, "Only two of five scenarios need a step. Should it go in Background?", ["Yes — it saves repeating the step twice", "No — Background is for steps every scenario needs", "Always, as long as the step is a Given", "Only if those two scenarios are tagged"], 1, "Keep it relevant."),
    q(B, "How many Background sections per feature (or Rule)?", ["Unlimited", "One", "Two", "Zero always"], 1, "One per level."),
    q(B, "Which step types belong in Background?", ["Then", "Given (context)", "When only", "Examples"], 1, "Context."),
    q(B, "A long Background hurts because?", ["It makes the parser slower", "Readers lose sight of what each scenario tests", "Cucumber doesn't allow long Backgrounds", "It breaks tags on the scenarios"], 1, "Keep it short."),
    q(B, "Background vs Before hook?", ["They're exactly the same thing", "Background is visible business context; hooks are code setup", "Hooks are written in Gherkin; Background is in code", "Background is code; hooks are written in Gherkin"], 1, "Visibility."),
    q(C, "What is a Scenario Outline for?", ["Adding comments between the scenarios", "Running the same steps with different data", "Tagging groups of related scenarios", "Defining hooks for setup and teardown"], 1, "Data-driven."),
    q(C, "How are placeholders written in a Scenario Outline?", ["{name}", "<name>", "$name", "[name]"], 1, "Angle brackets."),
    q(C, "Where do placeholder values come from?", ["Hooks", "The Examples table", "Background", "Tags"], 1, "Rows."),
    q(C, "How many times does an outline run with 4 Examples rows?", ["1", "4", "5", "0"], 1, "Once per row."),
    q(C, "Can an outline have several Examples blocks?", ["No — only one block allowed", "Yes, each optionally tagged", "Only two blocks per outline", "Only one per feature"], 1, "Grouped data."),
    q(C, "Synonym for Scenario Outline?", ["Scenario List", "Scenario Template", "Data Scenario", "Multi Scenario"], 1, "Template."),
    q(C, "What does the first row of an Examples table contain?", ["The first row of test data", "Headers matching the placeholders", "Tags for each row", "Comments about the data"], 1, "Header row."),
    q(C, "Why use an outline instead of copying scenarios?", ["Cucumber requires outlines for any data", "Avoids duplication when only data changes", "Outlines execute noticeably faster", "Outlines are needed for tags to work"], 1, "DRY."),
    q(C, "What does this produce?", ["1 scenario", "2 scenario runs", "3 runs", "Error"], 1, "Two data rows.", `Scenario Outline: Login
  When I sign in as "<user>"
  Examples:
    | user  |
    | ana   |
    | bob   |`),
    q(D, "What is a data table in Gherkin?", ["A database the tests read their data from", "A table under a step passing structured data to it", "The Examples table of a Scenario Outline", "A tag applied to a single step in a scenario"], 1, "Step argument."),
    q(D, "Data table vs Examples?", ["They're the same thing", "A data table feeds one step; Examples repeat the scenario", "Examples feed one step; a data table repeats the scenario", "There's no practical difference"], 1, "Scope."),
    q(D, "What is a doc string?", ["A comment block for human readers only", "A multi-line text block passed to a step, between \"\"\"", "A tag applied across several lines of a scenario", "A table of values passed to a single step"], 1, "Big text."),
    q(D, "Good use for a doc string?", ["Tags", "A JSON request body", "A single number", "Scenario names"], 1, "Multi-line content."),
    q(D, "How do you write a comment in Gherkin?", ["// comment", "# comment", "/* comment */", "-- comment"], 1, "Hash."),
    q(D, "What does Rule: do (Gherkin 6+)?", ["Defines a hook for setup code", "Groups scenarios under a business rule", "Defines tags shared by scenarios", "Runs code before each scenario"], 1, "Structure."),
    q(D, "Which keywords are valid in Gherkin?", ["Assume, Act, Assert, And, But, Feature, Scenario, Examples and Rule keywords", "Feature, Rule, Background, Scenario, Scenario Outline, Examples, Given, When, Then, And, But", "Setup, Test, Teardown, Given, When, Then, Feature, Story, Narrative and Rule", "Before, After, Given, When, Then, Feature, Scenario, Background and Table"], 1, "Keyword set."),
    q(D, "Can Gherkin be written in languages other than English?", ["No — English keywords only", "Yes — many spoken languages are supported", "Only French, German and English", "Only through third-party plugins"], 1, "# language: header."),
    q(D, "The '* ' bullet can replace?", ["Feature", "Any step keyword", "Examples", "Tags"], 1, "Asterisk steps."),
    q(E, "Which step is declarative?", ["When I click #email and type ana", "When Ana signs in", "When I press TAB", "When I scroll 200px"], 1, "Describe intent."),
    q(E, "Why avoid imperative UI steps?", ["Cucumber doesn't allow UI-level steps", "They're brittle and hard for stakeholders to read", "They make the tests run faster than they should", "They're required for any UI-facing scenario"], 1, "Implementation details."),
    q(E, "How many When steps should a scenario ideally have?", ["Many", "One", "Zero", "Three"], 1, "One action."),
    q(E, "What language should scenarios use?", ["Technical jargon", "Business/domain language", "SQL", "Java"], 1, "Ubiquitous language."),
    q(E, "Concrete example data is preferred because?", ["It keeps the scenario shorter", "It makes behaviour specific and testable", "Cucumber requires concrete values", "It makes the steps execute faster"], 1, "Specification by example."),
    q(E, "A scenario with 25 steps likely?", ["It's ideal for full coverage", "It tests too much or has needless detail", "It's required for end-to-end flows", "It will run faster overall"], 1, "Keep it focused."),
    q(E, "Who should be able to read Gherkin scenarios?", ["Only the developers writing steps", "Business stakeholders, testers and developers", "Only the testers who run them", "Only the build tools that parse them"], 1, "Shared understanding."),
    q(E, "Then steps should verify?", ["Internal database rows, every time", "Observable outcomes for the user or system", "Nothing — Then steps are optional", "The UI element coordinates on screen"], 1, "Outcomes."),
    q(E, "Is 'Given I am on the login page And I enter my email And I enter my password And I click Sign in' good?", ["Yes — it's clear, complete and explicit", "Too imperative — prefer 'Given I am signed in'", "Perfect — every single click is described", "Required, since login needs every step listed"], 1, "Collapse mechanics."),
    q(E, "The 'three amigos' practice brings together?", ["Three testers from three different teams", "Business, development and testing, to discuss examples", "Three managers who approve each scenario before work", "Three tools: Jira, Cucumber and Selenium together"], 1, "Collaborative discovery."),
    q(E, "Scenario titles should?", ["Be vague so the scenario can change later", "Describe the behaviour, e.g. 'Locked account cannot sign in'", "Be numbered in order, e.g. 'Scenario 14 — login'", "Be left empty, since the steps explain the behaviour"], 1, "Clear intent."),
    q(A, "Is Gherkin executable by itself?", ["Yes — Cucumber runs it directly", "No — steps need step definitions in code", "Only the Given steps execute", "Only inside an IDE plugin"], 1, "Glue code required."),
    q(C, "A placeholder <email> with an empty cell in Examples passes?", ["null always", "An empty string", "Error", "The header text"], 1, "Empty value."),
  ],
};
