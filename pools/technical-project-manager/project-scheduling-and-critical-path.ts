import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Building a Schedule";
const B = "The Critical Path";
const C = "Float (Slack)";
const D = "Compressing the Schedule";
const E = "Parallel Work Streams and Adjusting";

const NET = `A (3d) → B (5d) → D (2d)
A (3d) → C (2d) → D (2d)`;

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "project-scheduling-and-critical-path",
  idPrefix: "tpm.sched",
  questions: [
    q(A, "Most common dependency type?", ["Start-to-Finish", "Finish-to-Start", "Finish-to-Finish", "Start-to-Start"], 1, "B starts after A finishes."),
    q(A, "Start-to-Start means?", ["B starts after A finishes", "B can start once A starts", "B finishes when A finishes", "B finishes before A starts"], 1, "Parallel starts."),
    q(A, "Finish-to-Finish means?", ["B starts when A finishes", "B can't finish until A finishes", "B starts with A", "No link"], 1, "Linked finishes."),
    q(A, "Rarest dependency type?", ["Finish-to-Start", "Start-to-Finish", "Start-to-Start", "Finish-to-Finish"], 1, "Rarely used."),
    q(A, "What is lag?", ["Acceleration", "A delay between dependent activities", "A milestone", "A risk"], 1, "Wait time."),
    q(A, "What is lead?", ["A delay", "Allowing a successor to start before the predecessor finishes", "A manager", "A milestone"], 1, "Overlap."),
    q(A, "A milestone has duration?", ["One day", "Zero", "One week", "Variable"], 1, "Checkpoint."),
    q(A, "Which chart shows tasks as bars over time?", ["Pie chart", "Gantt chart", "Fishbone", "Pareto"], 1, "Timeline."),
    q(A, "Which diagram shows task dependencies as a network?", ["Gantt only", "Network (precedence) diagram", "Org chart", "Histogram"], 1, "PDM."),
    q(A, "Schedule building usually starts from?", ["The deadline only", "The WBS: activities, sequencing, durations, resources", "Salaries", "Code"], 1, "Process."),
    q(A, "'Wait 3 days after pouring concrete before building walls' is?", ["Lead", "Lag", "Float", "Crash"], 1, "Delay."),
    q(B, "What is the critical path?", ["The shortest path", "The longest path of dependent activities, setting minimum project duration", "The cheapest path", "The riskiest task"], 1, "Longest path."),
    q(B, "In the network, which path is critical?", ["A-C-D", "A-B-D", "Both", "Neither"], 1, "10 days vs 7.", NET),
    q(B, "In the network, minimum project duration?", ["7 days", "10 days", "12 days", "5 days"], 1, "A-B-D.", NET),
    q(B, "A critical-path task slips 2 days. Project impact?", ["None", "The project slips 2 days (unless recovered)", "Shortens", "Unknown always"], 1, "No float."),
    q(B, "Critical activities have total float of?", ["Maximum", "Zero", "One day", "Negative always"], 1, "No slack."),
    q(B, "How is the critical path found?", ["Guessing", "Forward pass (early dates) and backward pass (late dates)", "Alphabetically", "By cost"], 1, "CPM."),
    q(B, "Can a project have more than one critical path?", ["No", "Yes", "Only in Agile", "Only with lag"], 1, "Parallel equal paths."),
    q(B, "Can the critical path change during the project?", ["No", "Yes, as tasks finish early or late", "Only at start", "Never"], 1, "Dynamic."),
    q(B, "Adding engineers to non-critical tasks will?", ["Shorten the project", "Not shorten the project", "Always delay", "Remove risk"], 1, "Only critical matters."),
    q(B, "Forward pass calculates?", ["Late dates", "Early start and early finish", "Costs", "Float only"], 1, "Earliest."),
    q(B, "Backward pass calculates?", ["Early dates", "Late start and late finish", "Budget", "Risks"], 1, "Latest."),
    q(C, "In the network, how much float does C have?", ["0", "3 days", "5 days", "2 days"], 1, "10 − 7.", NET),
    q(C, "Total float formula?", ["ES − LS", "LS − ES (or LF − EF)", "EF + ES", "LF + LS"], 1, "Late minus early."),
    q(C, "Free float is?", ["Total float", "Time a task can slip without delaying the next task", "Project buffer", "Lag"], 1, "Local slack."),
    q(C, "Negative float indicates?", ["Ahead of schedule", "The schedule already misses its deadline", "Extra slack", "Nothing"], 1, "Behind."),
    q(C, "ES = 5, LS = 9. Total float?", ["5", "4", "9", "14"], 1, "9 − 5."),
    q(C, "Why is float useful?", ["It isn't", "Lets you schedule non-critical work flexibly and level resources", "Adds scope", "Removes risk"], 1, "Flexibility."),
    q(C, "Using up all float on a path makes it?", ["Shorter", "Critical (or near-critical)", "Cancelled", "Irrelevant"], 1, "Becomes critical."),
    q(C, "Near-critical paths deserve attention because?", ["They're cheap", "Small slips can make them critical", "They're done", "No reason"], 1, "Watch them."),
    q(D, "What is fast-tracking?", ["Adding resources", "Running sequential activities in parallel", "Cutting scope", "Adding lag"], 1, "Overlap."),
    q(D, "Fast-tracking's main risk?", ["Higher cost", "Rework and increased risk", "None", "Fewer tests"], 1, "Overlap risk."),
    q(D, "What is crashing?", ["Cancelling", "Adding resources to critical activities to shorten them", "Overlapping tasks", "Removing tests"], 1, "Spend to save time."),
    q(D, "Crashing's main downside?", ["Free", "Higher cost; not all work can be divided", "No effect", "Lower quality always"], 1, "Cost."),
    q(D, "Which activities should be crashed?", ["Any", "Critical-path activities with the lowest cost per day saved", "Non-critical", "The longest only"], 1, "Cheapest critical."),
    q(D, "Which compression has no direct extra cost?", ["Crashing", "Fast-tracking", "Hiring", "Overtime"], 1, "Parallelism."),
    q(D, "Brooks's Law relates to which technique?", ["Fast-tracking", "Crashing software tasks with more people", "Lag", "Float"], 1, "Late projects later."),
    q(D, "Another way to meet a fixed deadline besides crashing/fast-tracking?", ["Ignore it", "Reduce scope", "Add lag", "Remove milestones"], 1, "Scope trade-off."),
    q(D, "Compressing non-critical tasks?", ["Shortens the project", "Doesn't shorten the project", "Always helps", "Adds float to critical tasks"], 1, "Only critical matters."),
    q(E, "How can frontend and backend work in parallel before the API is built?", ["They can't", "Agree the API contract early and use mocks", "Wait", "Skip testing"], 1, "Contracts."),
    q(E, "When should you re-baseline a schedule?", ["Weekly", "After major approved changes", "Never", "When behind"], 1, "Controlled."),
    q(E, "How often should progress be tracked against the baseline?", ["Never", "Regularly, e.g. weekly", "At the end", "Annually"], 1, "Cadence."),
    q(E, "A slip is detected. Best communication?", ["Hide it", "Communicate early with options", "Wait until launch", "Blame"], 1, "Early warning."),
    q(E, "Critical chain project management uses?", ["Padding every task", "Shared buffers at the end of chains", "No buffers", "More lag"], 1, "Aggregated buffers."),
    q(E, "Parallel streams need?", ["No coordination", "Clear interfaces and integration points", "One team", "Serial work"], 1, "Interfaces."),
    q(E, "Schedule variance in practice indicates?", ["Cost", "Whether work is ahead or behind plan", "Quality", "Scope"], 1, "Timing."),
    q(E, "Agile release planning replaces detailed Gantt charts with?", ["Nothing", "Roadmaps and velocity-based forecasts", "Budgets", "Contracts"], 1, "Lighter planning."),
    q(E, "Why add integration milestones?", ["Decoration", "Confirm parallel streams actually work together", "Required", "Slow down"], 1, "De-risk."),
    q(A, "Resource constraints can lengthen a schedule because?", ["They don't", "Tasks wait for the same person even without logical dependencies", "Faster", "Lag"], 1, "Resource dependency."),
    q(B, "Why does knowing the critical path matter to a TPM?", ["Trivia", "It shows where delays and added effort affect the end date", "Required", "Budget only"], 1, "Focus."),
  ],
};
