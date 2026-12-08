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
    q(A, "Where can tags be placed?", ["Only on steps", "Above Feature, Rule, Scenario, Scenario Outline or Examples", "Only on Feature", "Inside steps"], 1, "Taggable elements."),
    q(A, "Can a scenario have several tags?", ["No", "Yes, e.g. @smoke @critical", "Only two", "Only one"], 1, "Multiple tags."),
    q(A, "A tag on a Feature applies to?", ["Only the first scenario", "Every scenario in that feature", "No scenarios", "Only outlines"], 1, "Inheritance."),
    q(A, "A tag on an Examples block applies to?", ["The whole feature", "Only the rows in that Examples block", "No rows", "All outlines"], 1, "Scoped."),
    q(A, "Can steps be tagged?", ["Yes", "No", "Only Given", "Only Then"], 1, "Steps aren't taggable."),
    q(A, "A feature tagged @checkout with a scenario tagged @smoke. Scenario's tags?", ["@smoke", "@checkout and @smoke", "@checkout", "None"], 1, "Inherited plus own."),
    q(A, "Tag names are?", ["Fixed by Cucumber", "Defined by your team", "Only @smoke and @regression", "Generated"], 1, "Free-form."),
    q(A, "Where do tags appear in a feature file?", ["After the keyword", "On the line(s) above the keyword", "In comments", "In step text"], 1, "Above."),
    q(A, "Are tags case-sensitive?", ["No", "Yes — @Smoke and @smoke differ", "Only first letter", "Only on Windows"], 1, "Exact match."),
    q(B, "Which expression runs scenarios tagged @smoke?", ["smoke", "\"@smoke\"", "\"#smoke\"", "\"tag=smoke\""], 1, "Simple tag."),
    q(B, "Which expression excludes work in progress?", ["\"@wip\"", "\"not @wip\"", "\"-wip\"", "\"!wip\""], 1, "not operator."),
    q(B, "\"@smoke and @critical\" selects?", ["Either tag", "Scenarios having both tags", "Neither", "All"], 1, "and."),
    q(B, "\"@smoke or @regression\" selects?", ["Both required", "Scenarios having either tag", "Neither", "None"], 1, "or."),
    q(B, "\"(@smoke or @regression) and not @slow\" selects?", ["Slow smoke tests", "Smoke or regression scenarios that aren't tagged @slow", "Only slow", "Nothing"], 1, "Combined."),
    q(B, "How do you pass tags in @CucumberOptions?", ["features = \"@smoke\"", "tags = \"@smoke\"", "glue = \"@smoke\"", "plugin = \"@smoke\""], 1, "tags attribute."),
    q(B, "Which system property filters tags from the command line?", ["-Dtags", "-Dcucumber.filter.tags=\"@smoke\"", "-Dcucumber.tags.run", "-Dfilter"], 1, "Property name."),
    q(B, "Old-style tag syntax like \"~@wip\" has been replaced by?", ["\"!@wip\"", "\"not @wip\"", "\"-@wip\"", "\"no @wip\""], 1, "Tag expressions."),
    q(B, "Scenario tagged only @regression. Does \"@smoke and @regression\" run it?", ["Yes", "No", "Sometimes", "Only on CI"], 1, "Needs both."),
    q(B, "Scenario tagged @api. Does \"not @ui\" run it?", ["No", "Yes", "Only with @smoke", "Error"], 1, "Not tagged @ui."),
    q(B, "Which operators do tag expressions support?", ["+ and -", "and, or, not and parentheses", "&& and || only", "XOR"], 1, "Boolean."),
    q(B, "An expression that matches no scenarios results in?", ["Error always", "Zero scenarios executed", "All executed", "Random"], 1, "Nothing runs."),
    q(C, "What does @Before(\"@requires-db\") do?", ["Runs before every scenario", "Runs only before scenarios tagged @requires-db", "Tags the hook", "Nothing"], 1, "Conditional hook."),
    q(C, "Why use tagged hooks?", ["Style", "Keep expensive setup off scenarios that don't need it", "Required", "Faster parsing"], 1, "Targeted setup."),
    q(C, "Can tagged hooks use expressions like \"@ui and not @headless\"?", ["No", "Yes", "Only single tags", "Only for After"], 1, "Full expressions."),
    q(C, "An @After(\"@ui\") hook quitting the browser runs for?", ["All scenarios", "Only scenarios tagged @ui", "No scenarios", "Only failed ones"], 1, "Scoped cleanup."),
    q(C, "A mock server needed only by @payments scenarios should start in?", ["Every scenario", "A hook tagged @payments", "Background of all features", "Feature file"], 1, "Tagged hook."),
    q(C, "Can a hook have both a tag expression and an order?", ["No", "Yes — @Before(value = \"@db\", order = 1)", "Only order", "Only tag"], 1, "Combined attributes."),
    q(D, "What are common suite tags?", ["@red, @blue", "@smoke, @regression", "@monday", "@java"], 1, "Suite selection."),
    q(D, "What's the purpose of a @wip tag?", ["Mark critical", "Mark work in progress so it can be excluded from CI", "Mark passed", "Mark manual"], 1, "Exclude unfinished."),
    q(D, "Tagging scenarios with @JIRA-1234 provides?", ["Speed", "Traceability to the user story", "Security", "Nothing"], 1, "Link to requirements."),
    q(D, "What should you do with flaky tests?", ["Delete silently", "Tag them (e.g. @flaky), quarantine and fix them", "Ignore forever", "Run twice and hope"], 1, "Visible quarantine."),
    q(D, "Why keep a documented tag vocabulary?", ["Bureaucracy", "Consistent tags make filtering and reporting reliable", "Required by Cucumber", "Faster runs"], 1, "Consistency."),
    q(D, "Which CI strategy fits tags?", ["Run everything always", "Smoke on each commit, full regression nightly", "Never run tests", "Run only @wip"], 1, "Tiered suites."),
    q(D, "Tags like @ui and @api help?", ["Nothing", "Run test types separately, e.g. API tests in a faster stage", "Colour reports", "Encrypt data"], 1, "Type filtering."),
    q(D, "@manual tags are used for?", ["Automated tests", "Scenarios documented but executed manually", "Hooks", "Data tables"], 1, "Excluded from automation runs."),
    q(D, "What else helps organise a large suite besides tags?", ["Nothing", "Folder structure by capability and parallel execution", "Longer scenarios", "Fewer step classes"], 1, "Structure."),
    q(D, "Priority tags like @critical let you?", ["Slow down", "Run the most important scenarios first or when time is short", "Hide failures", "Skip assertions"], 1, "Risk-based selection."),
    q(D, "Too many ad-hoc tags lead to?", ["Better organisation", "Confusion and unreliable filtering", "Faster tests", "Nothing"], 1, "Tag sprawl."),
    q(D, "Running scenarios in parallel requires?", ["Static state", "Independent scenarios with no shared mutable state", "One browser for all", "Ordered execution"], 1, "Isolation."),
    q(D, "Tags can drive reporting by?", ["Hiding results", "Grouping results per tag (e.g. pass rate of @critical)", "Deleting logs", "Nothing"], 1, "Tag-based reports."),
    q(D, "A team wants a 5-minute pre-merge check. Best approach?", ["Run full regression", "Tag a fast @smoke subset and run only that", "Skip tests", "Run @wip"], 1, "Fast feedback."),
    q(B, "Which runs everything except @slow and @manual?", ["\"@slow or @manual\"", "\"not @slow and not @manual\"", "\"@slow and @manual\"", "\"not (@slow and @manual)\""], 1, "Exclude both."),
    q(B, "\"not (@slow and @manual)\" excludes?", ["Anything slow or manual", "Only scenarios tagged both @slow and @manual", "Everything", "Nothing"], 1, "De Morgan."),
    q(A, "Tags on Rule: apply to?", ["Nothing", "All scenarios under that Rule", "Only the first", "Only Examples"], 1, "Inheritance."),
    q(C, "Without a tag, @Before applies to?", ["No scenarios", "All scenarios", "Only tagged ones", "Only features"], 1, "Global hook."),
    q(D, "Environment tags like @staging-only help?", ["Nothing", "Skip scenarios that can't run in other environments", "Encrypt", "Speed"], 1, "Environment filtering."),
    q(A, "Which tag placement is valid?", ["Given @smoke I log in", "@smoke on the line above Scenario:", "Scenario: @smoke", "In the Examples cells"], 1, "Above the keyword."),
    q(B, "Maven run with tag filter example?", ["mvn test tags=smoke", "mvn test -Dcucumber.filter.tags=\"@smoke\"", "mvn smoke", "mvn -tags"], 1, "System property."),
    q(D, "Should tags replace good scenario names?", ["Yes", "No — they complement clear names", "Always", "Only for UI"], 1, "Both matter."),
  ],
};
