import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Four Test Levels";
const B = "The Test Pyramid";
const C = "Functional vs Non-Functional Testing";
const D = "Other Common Test Types";
const E = "Static vs Dynamic Testing";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "test-levels-and-types",
  idPrefix: "sdet.levels",
  questions: [
    q(A, "Which test level checks a single method or class in isolation?", ["System testing", "Unit testing", "Acceptance testing", "Integration testing"], 1, "Smallest testable piece."),
    q(A, "Which level checks that a repository works with a real database?", ["Unit", "Integration", "Acceptance", "Smoke"], 1, "Components working together."),
    q(A, "Which level tests the complete integrated application against requirements?", ["Unit", "System testing", "Component", "Static"], 1, "End-to-end against the spec."),
    q(A, "Who usually performs or signs off acceptance testing?", ["Only the developers who built it", "Business users, product owners or customers", "The database admins for the system", "Nobody — it's signed off automatically"], 1, "Business readiness."),
    q(A, "What is UAT?", ["Unit Automation Testing", "User Acceptance Testing", "Universal API Test", "Unified Action Test"], 1, "Users confirm it meets needs."),
    q(A, "What's the difference between alpha and beta testing?", ["None — the two terms are interchangeable", "Alpha is in-house; beta is real users in their own setting", "Alpha is automated; beta is done manually by testers", "Beta is at unit level; alpha is at system level"], 1, "Location and audience."),
    q(A, "Which level is typically run on every build by developers?", ["Acceptance", "Unit", "System", "Beta"], 1, "Fast feedback."),
    q(A, "Testing two microservices exchanging messages is which level?", ["Unit", "Integration", "UAT", "Static"], 1, "Interfaces between services."),
    q(A, "In what order are levels typically executed?", ["Acceptance → System → Integration → Unit", "Unit → Integration → System → Acceptance", "System → Unit → Acceptance", "Random"], 1, "Bottom up."),
    q(A, "What does system testing usually need?", ["Only mocks for every dependency", "An environment close to production", "No environment — it runs in the IDE", "Full access to the source code"], 1, "Realistic setup."),
    q(B, "What does the test pyramid recommend?", ["Mostly UI tests, since they mirror users", "Many unit, fewer integration, few end-to-end UI", "Roughly equal numbers at every level", "Mainly manual tests, with a few automated"], 1, "Cheap, fast tests at the base."),
    q(B, "Why are unit tests at the bottom of the pyramid?", ["They're the least important tests", "They're fast, cheap and pinpoint failures", "They're slow, so they run least often", "They need a production-like environment"], 1, "Cost and speed."),
    q(B, "What is the 'ice-cream cone' anti-pattern?", ["Too many fast unit tests at the bottom", "Mostly slow UI tests, with few unit tests", "No automated tests at all in the suite", "Only API tests with no UI coverage"], 1, "Inverted pyramid."),
    q(B, "Why limit end-to-end UI tests?", ["They rarely find any real bugs", "They're slow, brittle and costly to maintain", "Licensing rules restrict their number", "They can't be automated reliably at all"], 1, "Keep only critical journeys."),
    q(B, "A suite of 2,000 Selenium tests takes 6 hours and fails randomly. Likely fix?", ["Add even more UI tests to cover gaps", "Push coverage down to unit and API tests", "Delete the whole suite and start again", "Run the suite once a month instead"], 1, "Rebalance the pyramid."),
    q(B, "Which layer usually covers business logic via HTTP endpoints?", ["The UI layer, through the browser", "The service/API (integration) layer", "The unit layer, and only that", "Manual exploratory testing"], 1, "Middle of the pyramid."),
    q(B, "Which test gives the most precise location of a defect?", ["E2E", "Unit test", "UAT", "Beta"], 1, "Small scope."),
    q(C, "What does functional testing check?", ["How fast the system responds", "What the system does against requirements", "How much CPU the server uses", "Whether the code follows the style guide"], 1, "Behaviour."),
    q(C, "Which is a non-functional test type?", ["Login validation", "Performance testing", "Cart total check", "Form field rules"], 1, "How well, not what."),
    q(C, "What does load testing apply?", ["No traffic at all, as a baseline", "The expected (peak) user load", "An unlimited, ever-growing load", "Random clicks from a crawler"], 1, "Expected volume."),
    q(C, "What does stress testing find?", ["Typos in the user interface", "The breaking point past normal capacity", "Requirements that are missing", "Accessibility problems on pages"], 1, "Push past limits."),
    q(C, "What is soak (endurance) testing for?", ["Short, sharp spikes in traffic", "Normal load for a long time, to find leaks/decline", "Checking the UI layout at different sizes", "Probing the system for security holes"], 1, "Long duration."),
    q(C, "Spike testing checks what?", ["Gradual growth in users over months", "Behaviour under sudden large jumps in load", "Static code quality across modules", "Usability for first-time users"], 1, "Sudden bursts."),
    q(C, "Checking a page works with a screen reader is which type?", ["Performance testing at load", "Accessibility (non-functional)", "Unit testing of components", "Regression testing of pages"], 1, "WCAG compliance."),
    q(C, "Verifying the app works on Chrome, Firefox and Safari is?", ["Load testing", "Compatibility testing", "Unit testing", "Static testing"], 1, "Cross-browser."),
    q(C, "Is security testing functional or non-functional?", ["Functional, like any feature test", "Usually classed as non-functional", "Neither — it's its own category", "Unit-level only"], 1, "Quality attribute."),
    q(C, "'Password reset email is sent' is which type of requirement?", ["Non-functional", "Functional", "Performance", "Usability"], 1, "A behaviour."),
    q(C, "'Search returns in under 2 seconds for 95% of requests' is?", ["A functional requirement", "Non-functional (performance)", "An acceptance criterion only", "A static analysis rule"], 1, "A quality target."),
    q(D, "What is smoke testing?", ["Exhaustive testing of every single feature", "A quick check that a build's critical paths work", "Security testing of the new build's endpoints", "Load testing of the new build at peak volume"], 1, "Build verification."),
    q(D, "What is sanity testing?", ["A full regression run of the suite", "A narrow check that a specific fix works", "Unit testing of the changed code", "Beta testing with real users"], 1, "Focused check."),
    q(D, "What is regression testing?", ["Testing the newly added features and nothing else", "Re-running tests so changes don't break old behaviour", "Testing on older hardware and browser configurations", "Testing performance again after each release"], 1, "Prime automation target."),
    q(D, "Which test type benefits most from automation?", ["Exploratory", "Regression", "Usability", "Ad hoc"], 1, "Run repeatedly."),
    q(D, "What is black-box testing?", ["Testing with full knowledge of the code", "Testing via inputs and outputs, not internals", "Testing the hardware the system runs on", "Testing without any requirements at all"], 1, "Spec-based."),
    q(D, "What is white-box testing?", ["UI testing through the browser", "Testing based on the code, e.g. branch coverage", "User acceptance testing by the business", "Beta testing with real customers"], 1, "Structure-based."),
    q(D, "What is grey-box testing?", ["No real testing — just a review of the code", "Partial internal knowledge plus black-box techniques", "Performance testing of the internals, nothing else", "UI testing through the browser, and nothing else"], 1, "Mix of both."),
    q(D, "What is exploratory testing?", ["Scripted, step-by-step test cases run in order", "Learning, designing and executing at the same time", "Automated regression scripts run in the pipeline", "Load testing at peak volumes with real data"], 1, "Unscripted, skill-based."),
    q(D, "A build arrives and QA first checks login, search and checkout open. Which type?", ["Regression", "Smoke", "Soak", "Static"], 1, "Is it testable?"),
    q(D, "After a bug fix, the tester verifies only that fix. Which type?", ["Smoke testing of the build", "Sanity / confirmation testing", "Load testing of the fix", "Beta testing with users"], 1, "Narrow and deep."),
    q(D, "Retesting a fixed defect is also called?", ["Regression testing", "Confirmation testing", "Smoke testing", "Soak testing"], 1, "Confirms the fix."),
    q(D, "Statement and branch coverage are associated with?", ["Black-box", "White-box testing", "UAT", "Exploratory"], 1, "Code structure."),
    q(E, "What is static testing?", ["Running the software with test data", "Examining artifacts without running them", "Load testing with static data", "Testing the UI layout only"], 1, "Reviews and analysis."),
    q(E, "Which is a static testing activity?", ["Executing Selenium tests", "A code review", "Load testing", "UAT"], 1, "No execution."),
    q(E, "What is dynamic testing?", ["Reviewing documents and designs", "Testing by executing the software", "Linting the source code", "Formal inspections of the code"], 1, "Execution."),
    q(E, "Why is static testing valuable?", ["It's required by law for every release", "It finds defects earliest, when they're cheapest", "It replaces the need for any other testing", "It's always faster than running unit tests"], 1, "Shift left."),
    q(E, "SonarQube flagging a possible null dereference is?", ["Dynamic testing", "Static analysis", "UAT", "Load testing"], 1, "Tool-based static testing."),
    q(E, "What does 'shift-left testing' mean?", ["Testing only on the left-hand monitor", "Starting testing activities earlier", "Testing only after the release ships", "Skipping reviews to start coding sooner"], 1, "Earlier is cheaper."),
    q(E, "Which is the most formal type of review?", ["Informal chat", "Inspection", "Pair glance", "Walkthrough"], 1, "Defined roles and metrics."),
    q(E, "A requirements review finds two contradictory rules. What kind of testing found it?", ["Dynamic", "Static", "Performance", "Regression"], 1, "Before any code exists."),
    q(E, "Can static testing find defects dynamic testing can't, like unreachable code?", ["No", "Yes", "Only in production", "Only with UI tests"], 1, "Different defect types."),
    q(E, "A linter enforcing coding standards is an example of?", ["Dynamic testing", "Static analysis", "UAT", "Smoke testing"], 1, "Automated static checks."),
  ],
};
