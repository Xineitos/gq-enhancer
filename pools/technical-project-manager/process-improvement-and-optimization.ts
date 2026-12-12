import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Analysing Workflows";
const B = "Finding Bottlenecks and Waste";
const C = "Improvement Frameworks";
const D = "Measuring Impact";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "process-improvement-and-optimization",
  idPrefix: "tpm.process",
  questions: [
    q(A, "What should you do before changing a process?", ["Change it immediately to save time", "Map and measure the current state", "Hire consultants to redesign it", "Buy a tool to automate it"], 1, "Baseline."),
    q(A, "Value stream mapping shows?", ["The organisation chart for the delivery teams", "Each step's process and wait time, request to delivery", "Salaries and costs across each of the teams", "The code and services behind each step"], 1, "Flow."),
    q(A, "Flow efficiency formula?", ["Wait time ÷ active time", "Active work time ÷ total lead time", "Throughput × work in progress", "Defects ÷ tests run"], 1, "Share of time working."),
    q(A, "2 days of work in a 20-day lead time. Flow efficiency?", ["20%", "10%", "50%", "2%"], 1, "2/20."),
    q(A, "Low flow efficiency usually means?", ["People are typing slowly", "Most time is spent waiting", "There are too many tests", "Flow is excellent"], 1, "Queues."),
    q(A, "Swimlane diagrams show?", ["Budgets and spend for each department", "Steps grouped by who does them, exposing handoffs", "Salaries and grades for each of the roles", "Risks and issues for each of the steps"], 1, "Responsibilities."),
    q(A, "'Go to the gemba' means?", ["Go home and rest before making changes", "Observe where the work actually happens", "Hold a meeting to discuss the work", "Write a report on how the process works"], 1, "Lean."),
    q(A, "Lead time vs cycle time?", ["They're the same measure, named differently", "Lead: request to delivery; cycle: started to finished", "Cycle time is always longer than lead time", "Lead time covers only the coding work"], 1, "Definitions."),
    q(A, "Who should be involved in analysing a workflow?", ["Only the managers", "The people doing the work", "Only external consultants", "Nobody in particular"], 1, "Real knowledge."),
    q(A, "Useful process data includes?", ["Opinions from the team, and nothing else", "Cycle time, queue sizes, rework rates", "Salaries and costs for each role", "Office size and seating layout"], 1, "Evidence."),
    q(B, "Theory of Constraints says throughput is limited by?", ["The fastest step", "The bottleneck", "Average step", "Management"], 1, "Constraint."),
    q(B, "Improving a non-bottleneck step usually?", ["Raises overall throughput straight away", "Doesn't improve overall throughput", "Doubles the output of the whole system", "Removes the real bottleneck automatically"], 1, "Focus on the constraint."),
    q(B, "Five focusing steps (TOC)?", ["Plan, do, check, act, repeat", "Identify, exploit, subordinate, elevate, repeat", "Define, measure, analyse, improve, control", "None"], 1, "TOC."),
    q(B, "Lean wastes in software include?", ["Testing and code review, which slow delivery", "Partial work, extra features, handoffs, delays, switching, defects", "Documentation, in every single case, whatever its purpose", "Meetings of any kind, and nothing else beyond them"], 1, "Wastes."),
    q(B, "5 Whys is used for?", ["Estimating effort", "Root cause analysis", "Hiring decisions", "Budget planning"], 1, "Ask why repeatedly."),
    q(B, "A fishbone (Ishikawa) diagram?", ["Shows the project schedule and its key milestones", "Organises possible causes of a problem into categories", "Shows the budget breakdown by department and quarter", "Shows the reporting structure and roles of the team"], 1, "Cause-effect."),
    q(B, "Pareto principle?", ["About a 50/50 split", "About 80% of problems from 20% of causes", "100% of problems from one cause", "A random spread of causes"], 1, "80/20."),
    q(B, "Code waits 3 weeks for approval after 2 days of development. Bottleneck?", ["The development work", "The approval/review step", "The testing step", "The deployment step"], 1, "Wait time."),
    q(B, "Handoffs are wasteful because?", ["They aren't wasteful in most teams", "Knowledge is lost; work waits in queues", "They're required by most processes", "They make the work move faster"], 1, "Lean waste."),
    q(B, "Task switching is wasteful because?", ["It isn't wasteful at all for engineers", "Each switch costs time to regain context", "It's more fun and varied for people", "It's required by most Agile frameworks"], 1, "Context switching."),
    q(B, "Rework from defects is which waste?", ["Inventory", "Defects", "Motion", "Transport"], 1, "Defects."),
    q(C, "PDCA stands for?", ["Plan, Design, Code, Approve", "Plan, Do, Check, Act", "Prepare, Deliver, Close, Archive", "None"], 1, "Deming cycle."),
    q(C, "Kaizen means?", ["A big-bang transformation programme", "Continuous, incremental improvement by everyone", "Firing the underperformers on the team", "Outsourcing the work to another firm"], 1, "Small steps."),
    q(C, "DMAIC (Six Sigma) stands for?", ["Do, Manage, Act, Improve, Check", "Define, Measure, Analyse, Improve, Control", "Design, Make, Assess, Install, Close", "None"], 1, "Six Sigma."),
    q(C, "Six Sigma focuses on?", ["Speed, and nothing else", "Reducing variation and defects", "Hiring the right people", "Marketing effectiveness"], 1, "Quality."),
    q(C, "Lean focuses on?", ["Adding steps", "Flow and eliminating waste", "Bigger teams", "More documentation"], 1, "Value."),
    q(C, "Kanban WIP limits?", ["Increase work in progress to keep people busy", "Cap WIP to expose bottlenecks and improve flow", "Remove the board entirely to reduce overhead", "Set salaries according to each person's throughput"], 1, "Flow."),
    q(C, "Little's Law?", ["Throughput = WIP × cycle time", "Cycle time = WIP ÷ throughput", "WIP = cycle ÷ throughput", "None"], 1, "Queueing."),
    q(C, "WIP 20, throughput 5 per week. Average cycle time?", ["2 weeks", "4 weeks", "100 weeks", "0.25 weeks"], 1, "20/5."),
    q(C, "Halving WIP at constant throughput does what to cycle time?", ["Doubles", "Halves", "Unchanged", "Zero"], 1, "Little's Law."),
    q(C, "Retrospectives support improvement when?", ["Never — retros are mostly just talk", "Each produces an owned, followed-up experiment", "Only complaints are shared in the room", "They're held once a year, at the end"], 1, "Action."),
    q(C, "Automating a manual release checklist is an example of?", ["A waste of valuable engineering time", "Process improvement cutting delay and errors", "Gold-plating the release process", "Scope creep in the release project"], 1, "Automation."),
    q(C, "Standardising work after a successful experiment is the ___ step of PDCA.", ["Plan", "Act", "Do", "Check"], 1, "Adopt."),
    q(D, "Before changing a process, define?", ["Nothing — just try it", "A baseline and a target", "Salaries for the team", "New tools to buy"], 1, "Measure."),
    q(D, "DORA's four key metrics?", ["Revenue, cost, profit and margin per release", "Deploy frequency, lead time, change failure rate, time to restore", "Velocity, bugs raised, hours worked and meetings held per sprint", "Uptime, latency, throughput and saturation of each service"], 1, "Delivery performance."),
    q(D, "Goodhart's Law?", ["Measure everything you possibly can", "A measure that becomes a target stops being a good measure", "Never measure people's work in any way", "Measures are always perfect if collected properly"], 1, "Gaming."),
    q(D, "Counter Goodhart's Law by?", ["Use a single metric for clarity and focus", "Pair metrics (speed with quality); focus on outcomes", "Stop using metrics altogether for teams", "Hide the metrics from the teams being measured"], 1, "Balance."),
    q(D, "Running changes as experiments means?", ["Changes made with no measurement", "Measure results, then keep or revert", "Permanent changes from the start", "Random changes to see what happens"], 1, "Evidence."),
    q(D, "Change failure rate measures?", ["How quickly the team hires new people", "Share of deployments causing failures", "Team velocity per sprint over time", "Budget spent per release on fixes"], 1, "Stability."),
    q(D, "Time to restore service measures?", ["How long the hiring process takes", "How fast service recovers after an incident", "How long the CI build takes to run", "How long code reviews take on average"], 1, "Recovery."),
    q(D, "Throughput measures?", ["Hours worked per person", "Items completed per period", "Bugs raised per period", "Meetings held per period"], 1, "Output rate."),
    q(D, "A cumulative flow diagram shows?", ["Salaries and team costs over the project's life", "Work in each state over time; widening bands flag bottlenecks", "Budgets planned against actual spend each month", "Risks opened and closed over the course of the project"], 1, "Flow visual."),
    q(D, "Why measure after a change?", ["It's bureaucracy for the PMO", "Confirm it actually improved things", "It's required by policy", "So someone can be blamed"], 1, "Validate."),
    q(B, "Waiting for environments is which waste?", ["Defects", "Delays/waiting", "Extra features", "Motion"], 1, "Waiting."),
    q(B, "Building features nobody uses is which waste?", ["Defects found in the product", "Extra features (overproduction)", "Waiting between process steps", "Handoffs between different teams"], 1, "Overproduction."),
    q(C, "Value-added vs non-value-added activity?", ["They're the same thing, just named differently", "Value-added changes the product in ways customers care about", "Non-value-added work is always required by the process", "Neither concept is useful for software delivery"], 1, "Lean distinction."),
    q(A, "Process maps help by?", ["Nothing in particular for the team", "Make the current workflow visible to all", "Replace the actual work that's being done", "Add more steps to the existing process"], 1, "Visibility."),
    q(D, "Leading indicator of delivery health?", ["Annual revenue figures", "Growing WIP and queue sizes", "Last year's NPS score", "Total headcount"], 1, "Early signal."),
    q(C, "Gemba walks, kaizen and 5S originate from?", ["The Agile Manifesto", "Lean / Toyota Production System", "The PMBOK Guide", "ITIL service management"], 1, "Lean."),
    q(B, "A queue growing in front of one step indicates?", ["Healthy, steady flow", "That step is a bottleneck", "Too few work items", "Nothing in particular"], 1, "Constraint."),
  ],
};
