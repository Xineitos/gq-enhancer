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
    q(A, "What should you do before changing a process?", ["Change it immediately", "Map and measure the current state", "Hire consultants", "Buy a tool"], 1, "Baseline."),
    q(A, "Value stream mapping shows?", ["Org chart", "Each step's process time and wait time from request to delivery", "Salaries", "Code"], 1, "Flow."),
    q(A, "Flow efficiency formula?", ["Wait ÷ active", "Active work time ÷ total lead time", "Throughput × WIP", "Defects ÷ tests"], 1, "Share of time working."),
    q(A, "2 days of work in a 20-day lead time. Flow efficiency?", ["20%", "10%", "50%", "2%"], 1, "2/20."),
    q(A, "Low flow efficiency usually means?", ["Slow typing", "Most time is spent waiting", "Too many tests", "Great flow"], 1, "Queues."),
    q(A, "Swimlane diagrams show?", ["Budgets", "Process steps grouped by who performs them, exposing handoffs", "Salaries", "Risks"], 1, "Responsibilities."),
    q(A, "'Go to the gemba' means?", ["Go home", "Observe where the work actually happens", "Hold a meeting", "Write a report"], 1, "Lean."),
    q(A, "Lead time vs cycle time?", ["Same", "Lead time: request to delivery; cycle time: work started to finished", "Cycle is longer", "Lead is coding only"], 1, "Definitions."),
    q(A, "Who should be involved in analysing a workflow?", ["Only managers", "The people doing the work", "Only consultants", "Nobody"], 1, "Real knowledge."),
    q(A, "Useful process data includes?", ["Opinions only", "Cycle time, queue sizes and rework rates", "Salaries", "Office size"], 1, "Evidence."),
    q(B, "Theory of Constraints says throughput is limited by?", ["The fastest step", "The bottleneck", "Average step", "Management"], 1, "Constraint."),
    q(B, "Improving a non-bottleneck step usually?", ["Increases throughput", "Doesn't improve overall throughput", "Doubles output", "Removes bottleneck"], 1, "Focus on the constraint."),
    q(B, "Five focusing steps (TOC)?", ["Plan, do, check, act, repeat", "Identify, exploit, subordinate, elevate, repeat", "Define, measure, analyse, improve, control", "None"], 1, "TOC."),
    q(B, "Lean wastes in software include?", ["Testing", "Partially done work, extra features, handoffs, delays, task switching, defects", "Documentation always", "Meetings only"], 1, "Wastes."),
    q(B, "5 Whys is used for?", ["Estimation", "Root cause analysis", "Hiring", "Budgets"], 1, "Ask why repeatedly."),
    q(B, "A fishbone (Ishikawa) diagram?", ["Shows schedules", "Organises possible causes of a problem into categories", "Shows budgets", "Shows teams"], 1, "Cause-effect."),
    q(B, "Pareto principle?", ["50/50", "About 80% of problems come from 20% of causes", "100% from one cause", "Random"], 1, "80/20."),
    q(B, "Code waits 3 weeks for approval after 2 days of development. Bottleneck?", ["Development", "The approval/review step", "Testing", "Deployment"], 1, "Wait time."),
    q(B, "Handoffs are wasteful because?", ["They aren't", "Knowledge is lost and work waits in queues", "Required", "Faster"], 1, "Lean waste."),
    q(B, "Task switching is wasteful because?", ["It isn't", "Each switch costs time to regain context", "It's fun", "Required"], 1, "Context switching."),
    q(B, "Rework from defects is which waste?", ["Inventory", "Defects", "Motion", "Transport"], 1, "Defects."),
    q(C, "PDCA stands for?", ["Plan, Design, Code, Approve", "Plan, Do, Check, Act", "Prepare, Deliver, Close, Archive", "None"], 1, "Deming cycle."),
    q(C, "Kaizen means?", ["Big-bang change", "Continuous, incremental improvement by everyone", "Firing", "Outsourcing"], 1, "Small steps."),
    q(C, "DMAIC (Six Sigma) stands for?", ["Do, Manage, Act, Improve, Check", "Define, Measure, Analyse, Improve, Control", "Design, Make, Assess, Install, Close", "None"], 1, "Six Sigma."),
    q(C, "Six Sigma focuses on?", ["Speed only", "Reducing variation and defects", "Hiring", "Marketing"], 1, "Quality."),
    q(C, "Lean focuses on?", ["Adding steps", "Flow and eliminating waste", "Bigger teams", "More documentation"], 1, "Value."),
    q(C, "Kanban WIP limits?", ["Increase WIP", "Cap work in progress to expose bottlenecks and improve flow", "Remove boards", "Set salaries"], 1, "Flow."),
    q(C, "Little's Law?", ["Throughput = WIP × cycle time", "Cycle time = WIP ÷ throughput", "WIP = cycle ÷ throughput", "None"], 1, "Queueing."),
    q(C, "WIP 20, throughput 5 per week. Average cycle time?", ["2 weeks", "4 weeks", "100 weeks", "0.25 weeks"], 1, "20/5."),
    q(C, "Halving WIP at constant throughput does what to cycle time?", ["Doubles", "Halves", "Unchanged", "Zero"], 1, "Little's Law."),
    q(C, "Retrospectives support improvement when?", ["Never", "Each produces an owned, followed-up experiment", "Only complaints are shared", "Held yearly"], 1, "Action."),
    q(C, "Automating a manual release checklist is an example of?", ["Waste", "Process improvement reducing delay and errors", "Gold-plating", "Scope creep"], 1, "Automation."),
    q(C, "Standardising work after a successful experiment is the ___ step of PDCA.", ["Plan", "Act", "Do", "Check"], 1, "Adopt."),
    q(D, "Before changing a process, define?", ["Nothing", "A baseline and target", "Salaries", "New tools"], 1, "Measure."),
    q(D, "DORA's four key metrics?", ["Revenue, cost, profit, margin", "Deployment frequency, lead time for changes, change failure rate, time to restore", "Velocity, bugs, hours, meetings", "None"], 1, "Delivery performance."),
    q(D, "Goodhart's Law?", ["Measure everything", "When a measure becomes a target, it ceases to be a good measure", "Never measure", "Measures are perfect"], 1, "Gaming."),
    q(D, "Counter Goodhart's Law by?", ["One metric", "Pairing metrics (speed with quality) and focusing on outcomes", "No metrics", "Hiding metrics"], 1, "Balance."),
    q(D, "Running changes as experiments means?", ["No measurement", "Measure results, then keep or revert", "Permanent changes", "Random changes"], 1, "Evidence."),
    q(D, "Change failure rate measures?", ["Hiring", "Share of deployments causing failures", "Velocity", "Budget"], 1, "Stability."),
    q(D, "Time to restore service measures?", ["Hiring time", "How quickly service recovers after an incident", "Build time", "Review time"], 1, "Recovery."),
    q(D, "Throughput measures?", ["Hours worked", "Items completed per period", "Bugs", "Meetings"], 1, "Output rate."),
    q(D, "A cumulative flow diagram shows?", ["Salaries", "Work in each state over time — widening bands signal bottlenecks", "Budgets", "Risks"], 1, "Flow visual."),
    q(D, "Why measure after a change?", ["Bureaucracy", "Confirm it actually improved things", "Required", "Blame"], 1, "Validate."),
    q(B, "Waiting for environments is which waste?", ["Defects", "Delays/waiting", "Extra features", "Motion"], 1, "Waiting."),
    q(B, "Building features nobody uses is which waste?", ["Defects", "Extra features (overproduction)", "Waiting", "Handoffs"], 1, "Overproduction."),
    q(C, "Value-added vs non-value-added activity?", ["Same", "Value-added changes the product in a way the customer cares about", "Non-value-added is required always", "Neither"], 1, "Lean distinction."),
    q(A, "Process maps help by?", ["Nothing", "Making the current workflow visible to everyone", "Replacing work", "Adding steps"], 1, "Visibility."),
    q(D, "Leading indicator of delivery health?", ["Annual revenue", "Growing WIP and queue sizes", "Last year's NPS", "Headcount"], 1, "Early signal."),
    q(C, "Gemba walks, kaizen and 5S originate from?", ["Agile manifesto", "Lean / Toyota Production System", "PMBOK", "ITIL"], 1, "Lean."),
    q(B, "A queue growing in front of one step indicates?", ["Healthy flow", "That step is a bottleneck", "Too few items", "Nothing"], 1, "Constraint."),
  ],
};
