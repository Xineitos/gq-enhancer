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
    q(A, "What is lag?", ["An acceleration between activities", "A delay between dependent activities", "A milestone marking completion", "A risk on the critical path"], 1, "Wait time."),
    q(A, "What is lead?", ["A delay deliberately added between two activities", "Letting a successor start before its predecessor ends", "The manager who leads the activity day to day", "A milestone that marks the end of a phase"], 1, "Overlap."),
    q(A, "A milestone has duration?", ["One day", "Zero", "One week", "Variable"], 1, "Checkpoint."),
    q(A, "Which chart shows tasks as bars over time?", ["Pie chart", "Gantt chart", "Fishbone", "Pareto"], 1, "Timeline."),
    q(A, "Which diagram shows task dependencies as a network?", ["A Gantt chart, and only a Gantt chart", "Network (precedence) diagram", "An organisation chart", "A resource histogram"], 1, "PDM."),
    q(A, "Schedule building usually starts from?", ["The deadline, and nothing else at all", "The WBS: activities, sequence, durations, resources", "The salaries and rates of the team members", "The codebase and the modules to be changed"], 1, "Process."),
    q(A, "'Wait 3 days after pouring concrete before building walls' is?", ["Lead", "Lag", "Float", "Crash"], 1, "Delay."),
    q(B, "What is the critical path?", ["The shortest path through the whole network", "The longest dependent path, setting minimum duration", "The cheapest path through the network of tasks", "The single riskiest task in the whole plan"], 1, "Longest path."),
    q(B, "In the network, which path is critical?", ["A-C-D", "A-B-D", "Both", "Neither"], 1, "10 days vs 7.", NET),
    q(B, "In the network, minimum project duration?", ["7 days", "10 days", "12 days", "5 days"], 1, "A-B-D.", NET),
    q(B, "A critical-path task slips 2 days. Project impact?", ["None — critical tasks have float to absorb it", "The project slips 2 days (unless recovered)", "The project gets shorter overall as a result", "The impact can never really be known in advance"], 1, "No float."),
    q(B, "Critical activities have total float of?", ["Maximum", "Zero", "One day", "Negative always"], 1, "No slack."),
    q(B, "How is the critical path found?", ["Guessing from experience with past projects", "Forward pass (early dates), backward pass (late dates)", "Sorting the tasks alphabetically by their names", "Ranking all the tasks by their cost to deliver"], 1, "CPM."),
    q(B, "Can a project have more than one critical path?", ["No", "Yes", "Only in Agile", "Only with lag"], 1, "Parallel equal paths."),
    q(B, "Can the critical path change during the project?", ["No — it's fixed once calculated", "Yes, as tasks finish early or late", "Only at the very start", "Never, after baselining"], 1, "Dynamic."),
    q(B, "Adding engineers to non-critical tasks will?", ["Shorten the project", "Not shorten the project", "Always delay", "Remove risk"], 1, "Only critical matters."),
    q(B, "Forward pass calculates?", ["Late start and late finish", "Early start and early finish", "Costs for each activity", "Float, and nothing else"], 1, "Earliest."),
    q(B, "Backward pass calculates?", ["Early start and early finish", "Late start and late finish", "The overall budget", "The project risks"], 1, "Latest."),
    q(C, "In the network, how much float does C have?", ["0", "3 days", "5 days", "2 days"], 1, "10 − 7.", NET),
    q(C, "Total float formula?", ["ES − LS", "LS − ES (or LF − EF)", "EF + ES (or LS + LF)", "LF + LS − EF"], 1, "Late minus early."),
    q(C, "Free float is?", ["The same as the total float on the path", "How long it can slip without delaying the next task", "The buffer kept at the very end of the project", "The lag deliberately placed between two tasks"], 1, "Local slack."),
    q(C, "Negative float indicates?", ["The project is ahead of schedule", "The schedule already misses its deadline", "There's extra slack available", "Nothing in particular"], 1, "Behind."),
    q(C, "ES = 5, LS = 9. Total float?", ["5", "4", "9", "14"], 1, "9 − 5."),
    q(C, "Why is float useful?", ["It isn't really useful in practice for PMs", "Schedule non-critical work flexibly; level resources", "It adds extra scope to the project for free", "It removes all of the risk from the schedule"], 1, "Flexibility."),
    q(C, "Using up all float on a path makes it?", ["Shorter than before", "Critical (or near-critical)", "Cancelled automatically", "Irrelevant to the end date"], 1, "Becomes critical."),
    q(C, "Near-critical paths deserve attention because?", ["They're cheap and easy to manage", "Small slips can make them critical", "They're already finished by then", "There's no real reason to watch them"], 1, "Watch them."),
    q(D, "What is fast-tracking?", ["Adding resources to critical tasks", "Running sequential activities in parallel", "Cutting scope to save time", "Adding lag between activities"], 1, "Overlap."),
    q(D, "Fast-tracking's main risk?", ["Higher cost from extra staff", "Rework and increased risk", "None at all", "Fewer tests being run"], 1, "Overlap risk."),
    q(D, "What is crashing?", ["Cancelling the non-critical tasks entirely", "Adding resources to critical tasks to shorten them", "Overlapping sequential tasks so they run together", "Removing tests from the plan to save some time"], 1, "Spend to save time."),
    q(D, "Crashing's main downside?", ["It's free, so there's no real downside", "Higher cost; not all work can be divided", "It has no effect on the project's duration", "It always lowers the quality of the work"], 1, "Cost."),
    q(D, "Which activities should be crashed?", ["Any activity at all, as long as it's long", "Critical tasks with the lowest cost per day saved", "Non-critical activities first, as they're cheaper", "The longest activities only, whatever their cost"], 1, "Cheapest critical."),
    q(D, "Which compression has no direct extra cost?", ["Crashing", "Fast-tracking", "Hiring", "Overtime"], 1, "Parallelism."),
    q(D, "Brooks's Law relates to which technique?", ["Fast-tracking sequential work in parallel", "Crashing software tasks with more people", "Adding lag between dependent activities", "Using up the float on non-critical paths"], 1, "Late projects later."),
    q(D, "Another way to meet a fixed deadline besides crashing/fast-tracking?", ["Ignore it", "Reduce scope", "Add lag", "Remove milestones"], 1, "Scope trade-off."),
    q(D, "Compressing non-critical tasks?", ["Shortens the project", "Doesn't shorten the project", "Always helps", "Adds float to critical tasks"], 1, "Only critical matters."),
    q(E, "How can frontend and backend work in parallel before the API is built?", ["They can't work in parallel", "Agree the API contract early; use mocks", "Wait until the API is fully built", "Skip integration testing"], 1, "Contracts."),
    q(E, "When should you re-baseline a schedule?", ["Every week, as a routine", "After major approved changes", "Never, once it's set", "Whenever the project is behind"], 1, "Controlled."),
    q(E, "How often should progress be tracked against the baseline?", ["Never, once it's baselined", "Regularly, e.g. weekly", "Only at the end", "Once a year"], 1, "Cadence."),
    q(E, "A slip is detected. Best communication?", ["Hide it until it's recovered", "Communicate early, with options", "Wait until the launch", "Blame the team responsible"], 1, "Early warning."),
    q(E, "Critical chain project management uses?", ["Padding every single task estimate", "Shared buffers at the end of chains", "No buffers at all, to keep focus", "More lag between dependent tasks"], 1, "Aggregated buffers."),
    q(E, "Parallel streams need?", ["No coordination at all", "Clear interfaces and integration points", "A single team doing everything", "Strictly serial work"], 1, "Interfaces."),
    q(E, "Schedule variance in practice indicates?", ["The cost of the work done so far", "Whether work is ahead or behind plan", "The quality of the work delivered", "Changes made to the agreed scope"], 1, "Timing."),
    q(E, "Agile release planning replaces detailed Gantt charts with?", ["Nothing — plans aren't needed", "Roadmaps and velocity-based forecasts", "Detailed budgets per sprint", "Signed contracts per release"], 1, "Lighter planning."),
    q(E, "Why add integration milestones?", ["They're decoration on the project plan", "Confirm parallel streams actually work together", "The methodology requires one per phase", "They slow delivery down to check quality"], 1, "De-risk."),
    q(A, "Resource constraints can lengthen a schedule because?", ["They don't affect the schedule at all", "Tasks wait for the same person, even without dependencies", "They make the schedule run faster than planned", "They add lag between activities automatically"], 1, "Resource dependency."),
    q(B, "Why does knowing the critical path matter to a TPM?", ["It's interesting trivia for the weekly project report", "It shows where delays and extra effort move the end date", "It's a formal requirement of every TPM job description", "It only matters when building the budget at the start"], 1, "Focus."),
  ],
};
