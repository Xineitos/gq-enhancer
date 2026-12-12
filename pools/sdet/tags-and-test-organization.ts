import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Adding Tags";
const B = "Tag Expressions";
const C = "Tagged Hooks";
const D = "Organisation Strategies";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "tags-and-test-organization",
  idPrefix: "sdet.tags",
  questions: [
    q(A, "What symbol starts a Cucumber tag?", ["#", "@", "$", "%"], 1, "e.g. @smoke."),
    q(A, "Where can tags be placed?", ["Only on individual steps in a scenario", "Above Feature, Rule, Scenario, Outline or Examples", "Only on the Feature line, nowhere else", "Inside the step text, after the keyword"], 1, "Taggable elements."),
    q(A, "Can a scenario have several tags?", ["No — only one tag per scenario", "Yes, e.g. @smoke @critical", "At most two tags per scenario", "Only if the feature has none"], 1, "Multiple tags."),
    q(A, "A tag on a Feature applies to?", ["Only the first scenario", "Every scenario in that feature", "No scenarios", "Only outlines"], 1, "Inheritance."),
    q(A, "A tag on an Examples block applies to?", ["Every scenario in the whole feature", "Only the rows in that Examples block", "None of the rows, since it's ignored", "Every outline in the same feature"], 1, "Scoped."),
    q(A, "Can steps be tagged?", ["Yes", "No", "Only Given", "Only Then"], 1, "Steps aren't taggable."),
    q(A, "A feature tagged @checkout with a scenario tagged @smoke. Scenario's tags?", ["Only @smoke, the closest tag", "@checkout and @smoke", "Only @checkout, from the feature", "No tags — they don't apply"], 1, "Inherited plus own."),
    q(A, "Tag names are?", ["Fixed by Cucumber", "Defined by your team", "Only @smoke and @regression", "Generated"], 1, "Free-form."),
    q(A, "Where do tags appear in a feature file?", ["On the same line, after the keyword", "On the line(s) above the keyword", "Inside a # comment above it", "Within the step text itself"], 1, "Above."),
    q(A, "Are tags case-sensitive?", ["No — they're case-insensitive", "Yes — @Smoke and @smoke differ", "Only the first letter matters", "Only on Windows machines"], 1, "Exact match."),
    q(B, "Which expression runs scenarios tagged @smoke?", ["smoke", "\"@smoke\"", "\"#smoke\"", "\"tag=smoke\""], 1, "Simple tag."),
    q(B, "Which expression excludes work in progress?", ["\"@wip\"", "\"not @wip\"", "\"-wip\"", "\"!wip\""], 1, "not operator."),
    q(B, "\"@smoke and @critical\" selects?", ["Scenarios with either tag", "Scenarios having both tags", "Scenarios with neither tag", "Every scenario in the suite"], 1, "and."),
    q(B, "\"@smoke or @regression\" selects?", ["Scenarios having both tags", "Scenarios having either tag", "Scenarios with neither tag", "No scenarios at all"], 1, "or."),
    q(B, "\"(@smoke or @regression) and not @slow\" selects?", ["Only the slow smoke and slow regression scenarios", "Smoke or regression scenarios that aren't @slow", "Only the scenarios that are tagged @slow, nothing else", "No scenarios at all — the expression syntax is invalid"], 1, "Combined."),
    q(B, "How do you pass tags in @CucumberOptions?", ["features = \"@smoke\"", "tags = \"@smoke\"", "glue = \"@smoke\"", "plugin = \"@smoke\""], 1, "tags attribute."),
    q(B, "Which system property filters tags from the command line?", ["-Dtags=\"@smoke\"", "-Dcucumber.filter.tags=\"@smoke\"", "-Dcucumber.tags.run=\"@smoke\"", "-Dfilter=\"@smoke\""], 1, "Property name."),
    q(B, "Old-style tag syntax like \"~@wip\" has been replaced by?", ["\"!@wip\"", "\"not @wip\"", "\"-@wip\"", "\"no @wip\""], 1, "Tag expressions."),
    q(B, "Scenario tagged only @regression. Does \"@smoke and @regression\" run it?", ["Yes", "No", "Sometimes", "Only on CI"], 1, "Needs both."),
    q(B, "Scenario tagged @api. Does \"not @ui\" run it?", ["No", "Yes", "Only with @smoke", "Error"], 1, "Not tagged @ui."),
    q(B, "Which operators do tag expressions support?", ["+ and - prefixes only", "and, or, not, and parentheses", "&& and || only", "XOR and NAND"], 1, "Boolean."),
    q(B, "An expression that matches no scenarios results in?", ["An error, every time", "Zero scenarios run", "Every scenario runs", "A random set runs"], 1, "Nothing runs."),
    q(C, "What does @Before(\"@requires-db\") do?", ["Runs before every scenario in the suite", "Runs only before @requires-db scenarios", "Adds the @requires-db tag to the hook", "Nothing — hooks can't take tags"], 1, "Conditional hook."),
    q(C, "Why use tagged hooks?", ["It's mostly a style preference for readability", "Keep costly setup off scenarios that don't need it", "Cucumber requires hooks to carry a tag expression", "It makes the Gherkin parser run noticeably faster"], 1, "Targeted setup."),
    q(C, "Can tagged hooks use expressions like \"@ui and not @headless\"?", ["No", "Yes", "Only single tags", "Only for After"], 1, "Full expressions."),
    q(C, "An @After(\"@ui\") hook quitting the browser runs for?", ["Every scenario in the suite", "Only scenarios tagged @ui", "No scenarios at all", "Only the failed ones"], 1, "Scoped cleanup."),
    q(C, "A mock server needed only by @payments scenarios should start in?", ["Every scenario", "A hook tagged @payments", "Background of all features", "Feature file"], 1, "Tagged hook."),
    q(C, "Can a hook have both a tag expression and an order?", ["No — a hook takes a tag expression or an order", "Yes — @Before(value = \"@db\", order = 1)", "Only the order can be set on a tagged hook", "Only the tag can be set; order is always 0"], 1, "Combined attributes."),
    q(D, "What are common suite tags?", ["@red, @blue", "@smoke, @regression", "@monday", "@java"], 1, "Suite selection."),
    q(D, "What's the purpose of a @wip tag?", ["To mark the most business-critical scenarios", "To mark work in progress so CI can skip it", "To mark scenarios that passed in the last run", "To mark scenarios that are executed by hand"], 1, "Exclude unfinished."),
    q(D, "Tagging scenarios with @JIRA-1234 provides?", ["Faster runs for that story's tests", "Traceability to the user story", "Better security for the story's data", "Nothing useful beyond decoration"], 1, "Link to requirements."),
    q(D, "What should you do with flaky tests?", ["Delete them quietly from the suite", "Tag them (e.g. @flaky), quarantine, then fix", "Ignore them permanently in reports", "Rerun them until they happen to pass"], 1, "Visible quarantine."),
    q(D, "Why keep a documented tag vocabulary?", ["It's mostly bureaucracy for the team", "Consistent tags make filtering and reports reliable", "Cucumber requires a registered vocabulary", "It makes the suite run noticeably faster"], 1, "Consistency."),
    q(D, "Which CI strategy fits tags?", ["Run the entire suite on every single commit", "Smoke on each commit; full regression nightly", "Never run the Cucumber tests inside CI", "Run only scenarios tagged @wip in CI"], 1, "Tiered suites."),
    q(D, "Tags like @ui and @api help?", ["Nothing in particular beyond labelling them", "Run test types separately, e.g. API in a fast stage", "Colour-code the HTML report by test layer", "Encrypt the test data used by each layer"], 1, "Type filtering."),
    q(D, "@manual tags are used for?", ["Fully automated tests only", "Scenarios documented but run by hand", "Hook methods in step classes", "Data tables in outlines"], 1, "Excluded from automation runs."),
    q(D, "What else helps organise a large suite besides tags?", ["Nothing else really helps with a big suite", "Folders by capability, plus parallel runs", "Longer scenarios that combine many checks", "Fewer step definition classes overall"], 1, "Structure."),
    q(D, "Priority tags like @critical let you?", ["Slow the whole suite down for extra safety", "Run the key ones first, or when time is short", "Hide failures in the critical areas from reports", "Skip assertions in critical steps to save time"], 1, "Risk-based selection."),
    q(D, "Too many ad-hoc tags lead to?", ["Better, more flexible organisation", "Confusion and unreliable filtering", "Faster test runs overall", "Nothing noticeable"], 1, "Tag sprawl."),
    q(D, "Running scenarios in parallel requires?", ["Shared static state passed between step classes", "Independent scenarios, no shared mutable state", "One browser instance shared by all scenarios", "A fixed execution order across all features"], 1, "Isolation."),
    q(D, "Tags can drive reporting by?", ["Hiding the failing results for certain tags", "Grouping results per tag, e.g. @critical pass rate", "Deleting the logs for any tags that passed", "Nothing — tags have no effect on reporting"], 1, "Tag-based reports."),
    q(D, "A team wants a 5-minute pre-merge check. Best approach?", ["Run the full regression before each merge", "Tag a fast @smoke subset and run only that", "Skip tests before merging to save time", "Run only the @wip scenarios"], 1, "Fast feedback."),
    q(B, "Which runs everything except @slow and @manual?", ["\"@slow or @manual\"", "\"not @slow and not @manual\"", "\"@slow and @manual\"", "\"not (@slow and @manual)\""], 1, "Exclude both."),
    q(B, "\"not (@slow and @manual)\" excludes?", ["Any scenario that's either slow or manual", "Only scenarios tagged both @slow and @manual", "Every scenario in the whole suite", "No scenarios — the expression is invalid"], 1, "De Morgan."),
    q(A, "Tags on Rule: apply to?", ["Nothing — Rule ignores tags", "All scenarios under that Rule", "Only the first scenario", "Only Examples blocks"], 1, "Inheritance."),
    q(C, "Without a tag, @Before applies to?", ["No scenarios", "All scenarios", "Only tagged ones", "Only features"], 1, "Global hook."),
    q(D, "Environment tags like @staging-only help?", ["Nothing in particular beyond labels", "Skip scenarios that can't run elsewhere", "Encrypt the staging-only test data", "Speed up runs against staging only"], 1, "Environment filtering."),
    q(A, "Which tag placement is valid?", ["Given @smoke I log in", "@smoke on the line above Scenario:", "Scenario: @smoke Log in", "Inside an Examples table cell"], 1, "Above the keyword."),
    q(B, "Maven run with tag filter example?", ["mvn test tags=@smoke", "mvn test -Dcucumber.filter.tags=\"@smoke\"", "mvn test -Dcucumber.tags=smoke -Pfilter", "mvn verify -Dfilter.tags=\"smoke only\""], 1, "System property."),
    q(D, "Should tags replace good scenario names?", ["Yes — tags are enough", "No — they complement names", "Always, for every scenario", "Only for UI scenarios"], 1, "Both matter."),
  ],
};
