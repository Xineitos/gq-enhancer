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
    q(A, "Who usually performs or signs off acceptance testing?", ["Only developers", "Business users, product owners or customers", "Database admins", "Nobody"], 1, "Business readiness."),
    q(A, "What is UAT?", ["Unit Automation Testing", "User Acceptance Testing", "Universal API Test", "Unified Action Test"], 1, "Users confirm it meets needs."),
    q(A, "What's the difference between alpha and beta testing?", ["None", "Alpha is in-house; beta is by real users in their own environment", "Alpha is automated", "Beta is unit level"], 1, "Location and audience."),
    q(A, "Which level is typically run on every build by developers?", ["Acceptance", "Unit", "System", "Beta"], 1, "Fast feedback."),
    q(A, "Testing two microservices exchanging messages is which level?", ["Unit", "Integration", "UAT", "Static"], 1, "Interfaces between services."),
    q(A, "In what order are levels typically executed?", ["Acceptance → System → Integration → Unit", "Unit → Integration → System → Acceptance", "System → Unit → Acceptance", "Random"], 1, "Bottom up."),
    q(A, "What does system testing usually need?", ["Only mocks", "An environment close to production", "No environment", "Source code access"], 1, "Realistic setup."),
    q(B, "What does the test pyramid recommend?", ["Mostly UI tests", "Many unit tests, fewer integration tests, few end-to-end UI tests", "Equal numbers at each level", "Only manual tests"], 1, "Cheap, fast tests at the base."),
    q(B, "Why are unit tests at the bottom of the pyramid?", ["They're unimportant", "They're fast, cheap and pinpoint failures", "They're slow", "They need production"], 1, "Cost and speed."),
    q(B, "What is the 'ice-cream cone' anti-pattern?", ["Too many unit tests", "Mostly slow UI tests with few unit tests", "No tests", "Only API tests"], 1, "Inverted pyramid."),
    q(B, "Why limit end-to-end UI tests?", ["They find no bugs", "They're slow, brittle and expensive to maintain", "They're illegal", "They can't be automated"], 1, "Keep only critical journeys."),
    q(B, "A suite of 2,000 Selenium tests takes 6 hours and fails randomly. Likely fix?", ["Add more UI tests", "Push coverage down to unit and API tests", "Delete all tests", "Run them monthly"], 1, "Rebalance the pyramid."),
    q(B, "Which layer usually covers business logic via HTTP endpoints?", ["UI layer", "Service/API (integration) layer", "Unit only", "Manual"], 1, "Middle of the pyramid."),
    q(B, "Which test gives the most precise location of a defect?", ["E2E", "Unit test", "UAT", "Beta"], 1, "Small scope."),
    q(C, "What does functional testing check?", ["How fast the system is", "What the system does against requirements", "Server CPU", "Code style"], 1, "Behaviour."),
    q(C, "Which is a non-functional test type?", ["Login validation", "Performance testing", "Cart total check", "Form field rules"], 1, "How well, not what."),
    q(C, "What does load testing apply?", ["No traffic", "The expected (peak) user load", "Infinite load", "Random clicks"], 1, "Expected volume."),
    q(C, "What does stress testing find?", ["Typos", "The breaking point beyond normal capacity", "Missing requirements", "Accessibility issues"], 1, "Push past limits."),
    q(C, "What is soak (endurance) testing for?", ["Short spikes", "Running normal load for a long time to find leaks and degradation", "UI layout", "Security"], 1, "Long duration."),
    q(C, "Spike testing checks what?", ["Gradual growth", "Behaviour under sudden large jumps in load", "Static code", "Usability"], 1, "Sudden bursts."),
    q(C, "Checking a page works with a screen reader is which type?", ["Performance", "Accessibility (non-functional)", "Unit", "Regression"], 1, "WCAG compliance."),
    q(C, "Verifying the app works on Chrome, Firefox and Safari is?", ["Load testing", "Compatibility testing", "Unit testing", "Static testing"], 1, "Cross-browser."),
    q(C, "Is security testing functional or non-functional?", ["Functional", "Usually classed as non-functional", "Neither", "Unit only"], 1, "Quality attribute."),
    q(C, "'Password reset email is sent' is which type of requirement?", ["Non-functional", "Functional", "Performance", "Usability"], 1, "A behaviour."),
    q(C, "'Search returns in under 2 seconds for 95% of requests' is?", ["Functional", "Non-functional (performance)", "Acceptance only", "Static"], 1, "A quality target."),
    q(D, "What is smoke testing?", ["Exhaustive testing", "A quick, shallow check that critical paths of a new build work", "Security testing", "Load testing"], 1, "Build verification."),
    q(D, "What is sanity testing?", ["Full regression", "A narrow check that a specific fix or change works", "Unit testing", "Beta testing"], 1, "Focused check."),
    q(D, "What is regression testing?", ["Testing new features only", "Re-running tests to ensure changes didn't break existing behaviour", "Testing old hardware", "Performance testing"], 1, "Prime automation target."),
    q(D, "Which test type benefits most from automation?", ["Exploratory", "Regression", "Usability", "Ad hoc"], 1, "Run repeatedly."),
    q(D, "What is black-box testing?", ["Testing with full code knowledge", "Testing via inputs and outputs without knowledge of internals", "Testing hardware", "Testing in the dark"], 1, "Spec-based."),
    q(D, "What is white-box testing?", ["UI testing", "Testing based on knowledge of the code, e.g. branch coverage", "UAT", "Beta"], 1, "Structure-based."),
    q(D, "What is grey-box testing?", ["No testing", "Partial knowledge of internals combined with black-box techniques", "Only performance", "Only UI"], 1, "Mix of both."),
    q(D, "What is exploratory testing?", ["Scripted step-by-step tests", "Simultaneous learning, test design and execution", "Automated regression", "Load testing"], 1, "Unscripted, skill-based."),
    q(D, "A build arrives and QA first checks login, search and checkout open. Which type?", ["Regression", "Smoke", "Soak", "Static"], 1, "Is it testable?"),
    q(D, "After a bug fix, the tester verifies only that fix. Which type?", ["Smoke", "Sanity / confirmation testing", "Load", "Beta"], 1, "Narrow and deep."),
    q(D, "Retesting a fixed defect is also called?", ["Regression testing", "Confirmation testing", "Smoke testing", "Soak testing"], 1, "Confirms the fix."),
    q(D, "Statement and branch coverage are associated with?", ["Black-box", "White-box testing", "UAT", "Exploratory"], 1, "Code structure."),
    q(E, "What is static testing?", ["Running the software", "Examining artifacts without executing them", "Load testing", "UI testing"], 1, "Reviews and analysis."),
    q(E, "Which is a static testing activity?", ["Executing Selenium tests", "A code review", "Load testing", "UAT"], 1, "No execution."),
    q(E, "What is dynamic testing?", ["Reviewing documents", "Testing by executing the software", "Linting", "Inspections"], 1, "Execution."),
    q(E, "Why is static testing valuable?", ["It's required by law", "It finds defects earliest, when they're cheapest to fix", "It replaces all testing", "It's faster than unit tests always"], 1, "Shift left."),
    q(E, "SonarQube flagging a possible null dereference is?", ["Dynamic testing", "Static analysis", "UAT", "Load testing"], 1, "Tool-based static testing."),
    q(E, "What does 'shift-left testing' mean?", ["Testing only on the left monitor", "Starting testing activities earlier in the lifecycle", "Testing after release", "Skipping reviews"], 1, "Earlier is cheaper."),
    q(E, "Which is the most formal type of review?", ["Informal chat", "Inspection", "Pair glance", "Walkthrough"], 1, "Defined roles and metrics."),
    q(E, "A requirements review finds two contradictory rules. What kind of testing found it?", ["Dynamic", "Static", "Performance", "Regression"], 1, "Before any code exists."),
    q(E, "Can static testing find defects dynamic testing can't, like unreachable code?", ["No", "Yes", "Only in production", "Only with UI tests"], 1, "Different defect types."),
    q(E, "A linter enforcing coding standards is an example of?", ["Dynamic testing", "Static analysis", "UAT", "Smoke testing"], 1, "Automated static checks."),
  ],
};
