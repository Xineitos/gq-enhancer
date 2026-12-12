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
    q(A, "Where do feature files usually live in a Maven project?", ["src/main/java/features", "src/test/resources/features", "target/classes/features", "features/ in the project root"], 1, "Test resources."),
    q(A, "Where do step definition classes usually live?", ["src/test/resources/steps", "src/test/java (glue package)", "src/main/resources/steps", "target/test-classes/glue"], 1, "Test Java code."),
    q(A, "How should feature files be grouped?", ["Alphabetically by their file name", "By business capability (login, checkout)", "By the tester who wrote each one", "By the date each one was written"], 1, "Domain structure."),
    q(A, "How many features per file?", ["Many", "One", "Two", "None"], 1, "One feature per file."),
    q(A, "Should step classes mirror feature files one-to-one?", ["Always — one step class per feature file", "No — organise by domain to reuse steps", "Yes — Cucumber requires that structure", "Only for UI-driven feature files"], 1, "Reuse."),
    q(A, "A good feature file name?", ["test1.feature", "account_login.feature", "stuff.feature", "a.feature"], 1, "Descriptive."),
    q(A, "Shared steps like 'Given I am signed in' belong?", ["Duplicated in every step definition class", "A common step class reused across features", "Nowhere — shared steps should be avoided", "Written inside each of the feature files"], 1, "DRY."),
    q(A, "Feature files are written mainly for?", ["The compiler and the build tools", "Humans — business and technical readers", "The load-testing and monitoring tools", "The database and its stored procedures"], 1, "Readable specs."),
    q(B, "What is a step definition?", ["A feature file describing behaviour", "An annotated method matching step text", "A tag that groups related scenarios", "A generated report of step results"], 1, "Glue code."),
    q(B, "Which annotations define steps in Cucumber-JVM?", ["@Test, the same as in plain JUnit", "@Given, @When, @Then (@And, @But)", "@Step, placed on each glue method", "@Run, along with the step's text"], 1, "io.cucumber.java.en."),
    q(B, "What does {string} match in a Cucumber Expression?", ["Any single word in the step", "Quoted text, passed as a String", "Numbers only", "Nothing at all"], 1, "Quoted text."),
    q(B, "What does {int} match?", ["A decimal number", "An integer (int/Integer)", "A single word", "Any quoted text"], 1, "Whole numbers."),
    q(B, "What does {word} match?", ["Any quoted text", "A single word, no spaces", "Only whole numbers", "The entire step line"], 1, "No spaces."),
    q(B, "Besides Cucumber Expressions, step patterns can use?", ["SQL patterns", "Regular expressions", "XPath", "JSON paths"], 1, "Regex supported."),
    q(B, "Step: Given a user \"ana\" with 3 orders. Expression?", ["a user {int} with {string} orders", "a user {string} with {int} orders", "a user ana with 3 orders only", "{string}{int}"], 1, "Order of params."),
    q(B, "How do captured values reach the method?", ["Through static fields", "As method parameters, in order", "Through tags on the scenario", "Through environment variables"], 1, "Parameter binding."),
    q(B, "A step with a data table receives it as?", ["A plain String with the raw table", "A DataTable (or List/Map) parameter", "A list of the scenario's tags", "Nothing — tables aren't passed"], 1, "Table argument."),
    q(B, "A step with a doc string receives it as?", ["A DataTable parameter with one row", "A String (or DocString) parameter", "A List<String>, one per line", "A Map of key/value pairs"], 1, "Text argument."),
    q(B, "Can @When(\"I search for {string}\") match 'And I search for \"laptop\"'?", ["No — the keyword must match exactly", "Yes — keywords don't affect matching", "Only if the step also uses When", "Only inside a Scenario Outline"], 1, "Text-based matching."),
    q(B, "Should step definitions contain assertions?", ["Never — keep them out of steps", "Yes, usually in the Then steps", "Only in the Given steps", "Only inside hooks"], 1, "Verify outcomes."),
    q(B, "Steps calling Page Objects rather than WebDriver directly is?", ["Bad practice — it hides what's tested", "Good — readable steps; UI detail in one place", "Not allowed by Cucumber's glue rules", "Slower to run, so it's usually avoided"], 1, "Layering."),
    q(C, "What happens when no step definition matches a step?", ["It passes silently and is skipped", "It's undefined; Cucumber suggests a snippet", "It fails to compile the test project", "A random step definition runs instead"], 1, "Undefined."),
    q(C, "What happens when two step definitions match the same text?", ["The first one wins", "An ambiguous step error", "Both of them run", "The last one wins"], 1, "Ambiguity."),
    q(C, "How do you fix an ambiguous step?", ["Delete one of the feature files", "Make the expressions specific enough", "Add tags so only one of them runs", "Move the step into a Background"], 1, "Unique matches."),
    q(C, "What does throwing PendingException mean?", ["The step has passed successfully", "It's a placeholder, not implemented yet", "An assertion in the step has failed", "The step text matches two methods"], 1, "Pending."),
    q(C, "After a step fails, the remaining steps in that scenario are?", ["Run anyway", "Skipped", "Retried", "Passed"], 1, "Skipped."),
    q(C, "Where do undefined-step snippets appear?", ["In the IDE only", "In the console/run output", "In the feature file", "Nowhere"], 1, "Copy and paste."),
    q(C, "Strict mode (default in recent versions) treats undefined/pending steps as?", ["Passed", "Failures", "Ignored", "Warnings only"], 1, "Fail the run."),
    q(D, "With JUnit 4, which annotation runs Cucumber?", ["@Test(Cucumber.class)", "@RunWith(Cucumber.class)", "@Cucumber(features = ...)", "@Suite with Cucumber"], 1, "JUnit 4 runner."),
    q(D, "What does @CucumberOptions(glue = ...) specify?", ["Where the feature files are", "Packages with steps and hooks", "Which tags to run", "Which reports to write"], 1, "Glue path."),
    q(D, "What does @CucumberOptions(features = ...) specify?", ["Packages with the steps", "Where the feature files are", "The report plugins", "The hook classes"], 1, "Feature path."),
    q(D, "Which plugin produces an HTML report?", ["\"pretty\"", "\"html:target/cucumber.html\"", "\"junit:target/cucumber.xml\"", "\"progress\""], 1, "HTML formatter."),
    q(D, "The \"pretty\" plugin does what?", ["Writes an HTML report to target/", "Readable Gherkin and results in the console", "Writes a JSON results file for CI", "Captures screenshots on each failure"], 1, "Console output."),
    q(D, "With JUnit 5 Platform, which annotations set up a Cucumber suite?", ["@RunWith(Cucumber.class) with @CucumberOptions, unchanged", "@Suite, @IncludeEngines(\"cucumber\"), @SelectClasspathResource", "@CucumberTest and @Glue placed on a JUnit 5 test class", "@Test with a features attribute on each test method"], 1, "JUnit Platform Suite."),
    q(D, "Which property sets glue in JUnit 5 Cucumber config?", ["cucumber.steps", "cucumber.glue", "glue.path", "steps.package"], 1, "Configuration parameter."),
    q(D, "The JSON plugin output is often used for?", ["Nothing beyond local debugging", "Third-party reports or CI dashboards", "Recording new scenarios from runs", "Correlating values between steps"], 1, "Integrations."),
    q(D, "Steps in a package not listed in glue?", ["Found anyway on the classpath", "Not found — shown as undefined", "They run twice", "A compile error"], 1, "Glue scope."),
    q(E, "When does @Before run?", ["Once per run", "Before each scenario", "Before each step", "After each scenario"], 1, "Scenario hook."),
    q(E, "When does @After run?", ["Before each scenario starts running", "After each scenario, even failed ones", "Only after scenarios that pass", "Once, at the end of the whole run"], 1, "Cleanup."),
    q(E, "@BeforeStep runs?", ["Once per feature", "Before each step", "Before each scenario", "Never"], 1, "Step hook."),
    q(E, "@BeforeAll methods must be?", ["Instance methods", "static", "private", "abstract"], 1, "Once per run."),
    q(E, "How can an @After hook attach a screenshot on failure?", ["Call driver.quit() first, then take the screenshot", "If scenario.isFailed(), call scenario.attach(bytes, \"image/png\", name)", "Add a @screenshot tag to scenarios that tend to fail", "Put a screenshot step inside every feature's Background"], 1, "Scenario API."),
    q(E, "How do you control hook order?", ["Alphabetical order of the method names", "The order attribute, e.g. @Before(order = 1)", "The order of the files on the disk", "It's random on every run"], 1, "order parameter."),
    q(E, "Can hooks be limited to tagged scenarios?", ["No", "Yes — @Before(\"@ui\")", "Only @After", "Only BeforeAll"], 1, "Tag expressions."),
    q(E, "How should state be shared between step classes?", ["Static fields on a shared helper class", "Dependency injection, e.g. PicoContainer or Spring", "Global variables held on the runner class", "Writing values out to temporary files"], 1, "Per-scenario DI."),
    q(E, "Are step definition classes instantiated per scenario?", ["No — once per run", "Yes — once per scenario", "Once per feature file", "Once per step"], 1, "Fresh state."),
    q(E, "Why avoid static state across scenarios?", ["It makes the test runs noticeably faster", "It leaks between scenarios; breaks parallel runs", "Cucumber requires static state in its glue", "It isn't actually possible in Java"], 1, "Isolation."),
    q(E, "A WebDriver should typically be quit in?", ["A Given step", "An @After hook", "Background", "Feature file"], 1, "Cleanup."),
    q(B, "What's wrong with a step definition that has 200 lines of code?", ["Nothing — long steps are fine", "Logic belongs in helpers/page objects", "It's too short to be useful", "Cucumber requires long steps"], 1, "Thin glue."),
    q(C, "Running with dryRun = true does what?", ["Executes every step as normal", "Checks each step has a definition, without running", "Deletes any step that has no definition", "Generates test data for each of the steps"], 1, "Fast check."),
  ],
};
