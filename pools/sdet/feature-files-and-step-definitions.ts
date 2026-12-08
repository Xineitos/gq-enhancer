import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Organising Feature Files";
const B = "Step Definitions";
const C = "Undefined, Ambiguous and Pending";
const D = "Runner and Glue";
const E = "Hooks and Sharing State";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "feature-files-and-step-definitions",
  idPrefix: "sdet.steps",
  questions: [
    q(A, "Where do feature files usually live in a Maven project?", ["src/main/java", "src/test/resources/features", "target/", "pom.xml"], 1, "Test resources."),
    q(A, "Where do step definition classes usually live?", ["src/test/resources", "src/test/java (in the glue package)", "src/main/resources", "target/"], 1, "Test Java code."),
    q(A, "How should feature files be grouped?", ["Alphabetically", "By business capability (login, checkout, search)", "By tester", "By date"], 1, "Domain structure."),
    q(A, "How many features per file?", ["Many", "One", "Two", "None"], 1, "One feature per file."),
    q(A, "Should step classes mirror feature files one-to-one?", ["Always", "No — organise by domain so steps are reused", "Required", "Only for UI"], 1, "Reuse."),
    q(A, "A good feature file name?", ["test1.feature", "account_login.feature", "stuff.feature", "a.feature"], 1, "Descriptive."),
    q(A, "Shared steps like 'Given I am signed in' belong?", ["Duplicated in each class", "In a common step class reused across features", "Nowhere", "In feature files"], 1, "DRY."),
    q(A, "Feature files are written mainly for?", ["The compiler", "Humans — business and technical readers", "Load tests", "Databases"], 1, "Readable specs."),
    q(B, "What is a step definition?", ["A feature file", "A method annotated to match Gherkin step text and run code", "A tag", "A report"], 1, "Glue code."),
    q(B, "Which annotations define steps in Cucumber-JVM?", ["@Test", "@Given, @When, @Then (and @And, @But)", "@Step", "@Run"], 1, "io.cucumber.java.en."),
    q(B, "What does {string} match in a Cucumber Expression?", ["Any word", "Text in double (or single) quotes, passed as a String", "Numbers", "Nothing"], 1, "Quoted text."),
    q(B, "What does {int} match?", ["Decimals", "An integer, passed as int/Integer", "Words", "Quotes"], 1, "Whole numbers."),
    q(B, "What does {word} match?", ["Quoted text", "A single word without whitespace", "Numbers", "Entire lines"], 1, "No spaces."),
    q(B, "Besides Cucumber Expressions, step patterns can use?", ["SQL", "Regular expressions", "XPath", "JSON"], 1, "Regex supported."),
    q(B, "Step: Given a user \"ana\" with 3 orders. Expression?", ["a user {int} with {string} orders", "a user {string} with {int} orders", "a user ana with 3 orders only", "{string}{int}"], 1, "Order of params."),
    q(B, "How do captured values reach the method?", ["Static fields", "As method parameters, in order", "Through tags", "Environment variables"], 1, "Parameter binding."),
    q(B, "A step with a data table receives it as?", ["String", "A DataTable (or converted List/Map) parameter", "Tags", "Nothing"], 1, "Table argument."),
    q(B, "A step with a doc string receives it as?", ["DataTable", "A String (or DocString) parameter", "Nothing", "Map"], 1, "Text argument."),
    q(B, "Can @When(\"I search for {string}\") match 'And I search for \"laptop\"'?", ["No", "Yes — keywords don't matter for matching", "Only with When", "Only in outlines"], 1, "Text-based matching."),
    q(B, "Should step definitions contain assertions?", ["Never", "Yes, typically in Then steps", "Only Given", "Only in hooks"], 1, "Verify outcomes."),
    q(B, "Steps calling Page Objects rather than WebDriver directly is?", ["Bad", "Good — keeps steps readable and UI details in one place", "Not allowed", "Slower"], 1, "Layering."),
    q(C, "What happens when no step definition matches a step?", ["Passes", "The step is undefined; Cucumber suggests a snippet", "Throws compile error", "Runs randomly"], 1, "Undefined."),
    q(C, "What happens when two step definitions match the same text?", ["First wins", "Ambiguous step error", "Both run", "Last wins"], 1, "Ambiguity."),
    q(C, "How do you fix an ambiguous step?", ["Delete the feature", "Make expressions more specific so only one matches", "Add tags", "Use Background"], 1, "Unique matches."),
    q(C, "What does throwing PendingException mean?", ["Passed", "The step is a placeholder not yet implemented", "Failed assertion", "Ambiguous"], 1, "Pending."),
    q(C, "After a step fails, the remaining steps in that scenario are?", ["Run anyway", "Skipped", "Retried", "Passed"], 1, "Skipped."),
    q(C, "Where do undefined-step snippets appear?", ["In the IDE only", "In the console/run output", "In the feature file", "Nowhere"], 1, "Copy and paste."),
    q(C, "Strict mode (default in recent versions) treats undefined/pending steps as?", ["Passed", "Failures", "Ignored", "Warnings only"], 1, "Fail the run."),
    q(D, "With JUnit 4, which annotation runs Cucumber?", ["@Test", "@RunWith(Cucumber.class)", "@Cucumber", "@Suite"], 1, "JUnit 4 runner."),
    q(D, "What does @CucumberOptions(glue = ...) specify?", ["Feature files", "Packages containing step definitions and hooks", "Tags", "Reports"], 1, "Glue path."),
    q(D, "What does @CucumberOptions(features = ...) specify?", ["Step packages", "Where feature files are", "Plugins", "Hooks"], 1, "Feature path."),
    q(D, "Which plugin produces an HTML report?", ["\"pretty\"", "\"html:target/cucumber.html\"", "\"junit\"", "\"progress\""], 1, "HTML formatter."),
    q(D, "The \"pretty\" plugin does what?", ["HTML report", "Prints readable Gherkin with results to the console", "JSON", "Screenshots"], 1, "Console output."),
    q(D, "With JUnit 5 Platform, which annotations set up a Cucumber suite?", ["@RunWith only", "@Suite, @IncludeEngines(\"cucumber\"), @SelectClasspathResource", "@CucumberTest", "@Test"], 1, "JUnit Platform Suite."),
    q(D, "Which property sets glue in JUnit 5 Cucumber config?", ["cucumber.steps", "cucumber.glue", "glue.path", "steps.package"], 1, "Configuration parameter."),
    q(D, "The JSON plugin output is often used for?", ["Nothing", "Third-party reports like cluecumber or CI dashboards", "Recording", "Correlation"], 1, "Integrations."),
    q(D, "Steps in a package not listed in glue?", ["Found anyway", "Not found — steps show as undefined", "Run twice", "Compile error"], 1, "Glue scope."),
    q(E, "When does @Before run?", ["Once per run", "Before each scenario", "Before each step", "After each scenario"], 1, "Scenario hook."),
    q(E, "When does @After run?", ["Before each scenario", "After each scenario, even if it failed", "Only on pass", "Once per run"], 1, "Cleanup."),
    q(E, "@BeforeStep runs?", ["Once per feature", "Before each step", "Before each scenario", "Never"], 1, "Step hook."),
    q(E, "@BeforeAll methods must be?", ["Instance methods", "static", "private", "abstract"], 1, "Once per run."),
    q(E, "How can an @After hook attach a screenshot on failure?", ["Not possible", "Check scenario.isFailed() and call scenario.attach(bytes, \"image/png\", name)", "Tags", "Background"], 1, "Scenario API."),
    q(E, "How do you control hook order?", ["Alphabetical", "The order attribute, e.g. @Before(order = 1)", "File order", "Random"], 1, "order parameter."),
    q(E, "Can hooks be limited to tagged scenarios?", ["No", "Yes — @Before(\"@ui\")", "Only @After", "Only BeforeAll"], 1, "Tag expressions."),
    q(E, "How should state be shared between step classes?", ["Static fields", "Dependency injection, e.g. cucumber-picocontainer or Spring", "Global variables", "Files"], 1, "Per-scenario DI."),
    q(E, "Are step definition classes instantiated per scenario?", ["No, once", "Yes — a new instance per scenario", "Per feature", "Per run"], 1, "Fresh state."),
    q(E, "Why avoid static state across scenarios?", ["Faster", "It leaks between scenarios and breaks parallel runs", "Required", "Not possible"], 1, "Isolation."),
    q(E, "A WebDriver should typically be quit in?", ["A Given step", "An @After hook", "Background", "Feature file"], 1, "Cleanup."),
    q(B, "What's wrong with a step definition that has 200 lines of code?", ["Nothing", "Logic belongs in helpers/page objects; steps should be thin", "Too short", "Required"], 1, "Thin glue."),
    q(C, "Running with dryRun = true does what?", ["Executes steps", "Checks every step has a definition without running code", "Deletes steps", "Generates data"], 1, "Fast check."),
  ],
};
