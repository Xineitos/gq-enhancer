import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Calculating Capacity";
const B = "Resource Allocation";
const C = "Competing Priorities";
const D = "Sustainable Pace";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "capacity-planning-and-resource-allocation",
  idPrefix: "tpm.capacity",
  questions: [
    q(A, "Basic capacity formula?", ["People × salary", "People × available days × productive hours per day", "Story points × bugs", "Days × meetings"], 1, "Availability."),
    q(A, "What should be subtracted from raw capacity?", ["Nothing", "Holidays, PTO, training, on-call and recurring meetings", "Lunch only", "Weekends twice"], 1, "Real availability."),
    q(A, "What is a focus factor?", ["Team mood", "The share of time available for planned work after interruptions", "A bonus", "A KPI"], 1, "Often 60–80%."),
    q(A, "4 engineers × 10 days × 6 hours = ?", ["60", "240", "400", "24"], 1, "Raw hours."),
    q(A, "240 hours with a 75% focus factor gives?", ["240", "180", "120", "200"], 1, "240 × 0.75."),
    q(A, "Why not plan to 100% of hours?", ["Laziness", "Interruptions, support work and context switching always occur", "Required by law", "It's fine"], 1, "Realism."),
    q(A, "In Agile, capacity can be expressed as?", ["Salaries", "Story points from velocity adjusted for availability", "Lines of code", "Tickets closed last year"], 1, "Velocity-based."),
    q(A, "Next sprint, one of five engineers is out. Rough capacity adjustment?", ["None", "About 20% lower", "50% lower", "Double"], 1, "1/5 fewer."),
    q(A, "On-call rotations should be?", ["Ignored", "Subtracted from planned capacity", "Doubled", "Added"], 1, "Real load."),
    q(A, "Meetings take 8 hours per person per sprint. Effect?", ["None", "Reduces productive capacity", "Increases velocity", "Counts as features"], 1, "Overhead."),
    q(A, "Planned vs actual capacity tracking helps?", ["Blame", "Improve future plans", "Payroll", "Nothing"], 1, "Calibration."),
    q(A, "New team members' capacity in their first weeks is?", ["Full", "Reduced while they ramp up — and they consume mentor time", "Double", "Zero always"], 1, "Ramp-up."),
    q(B, "Resource allocation should be based on?", ["Seniority only", "Priority, skills and availability", "Alphabet", "Random"], 1, "Fit."),
    q(B, "A skills matrix shows?", ["Salaries", "Who has which skills and at what level", "Org chart", "Risks"], 1, "Capabilities."),
    q(B, "Only one engineer understands the billing system. This is?", ["Efficient", "A single point of failure", "Ideal", "A KPI"], 1, "Bus factor."),
    q(B, "How to reduce a single point of failure?", ["Ignore it", "Pairing, documentation and knowledge transfer", "Fire them", "Hire later"], 1, "Spread knowledge."),
    q(B, "Assigning one person to five projects causes?", ["Efficiency", "Heavy context-switching losses", "Better focus", "Nothing"], 1, "Multitasking cost."),
    q(B, "Resource levelling?", ["Changes salaries", "Shifts tasks to resolve over-allocation, possibly extending the schedule", "Removes people", "Adds scope"], 1, "May move dates."),
    q(B, "Resource smoothing?", ["Extends the end date", "Adjusts within float so the end date doesn't change", "Hires staff", "Cuts scope"], 1, "Within float."),
    q(B, "A RACI chart clarifies?", ["Budgets", "Who is Responsible, Accountable, Consulted, Informed", "Schedules", "Salaries"], 1, "Roles."),
    q(B, "Two projects need the same DBA in March. Options?", ["Ignore", "Sequence the work, find/train another person, or re-prioritise", "Double-book silently", "Cancel both"], 1, "Resolve conflict."),
    q(B, "Over-allocation means?", ["Under-used", "Assigned more work than available time", "On holiday", "Fully trained"], 1, "Overload."),
    q(B, "Contractors can help capacity but bring?", ["No cost", "Onboarding time, knowledge-retention and cost considerations", "No risk", "Instant velocity"], 1, "Trade-offs."),
    q(B, "Brooks's Law warns?", ["Add people early", "Adding people to a late software project can make it later", "Remove people", "Never hire"], 1, "Ramp-up and communication."),
    q(C, "Demand exceeds capacity. TPM should?", ["Accept everything", "Make trade-offs explicit and get leadership to prioritise", "Work weekends permanently", "Hide it"], 1, "Visible choices."),
    q(C, "Cost of delay helps prioritise by?", ["Alphabet", "How much value is lost by waiting", "Effort only", "Team preference"], 1, "Economic view."),
    q(C, "A portfolio view shows?", ["One project", "All work competing for the same people", "Salaries", "Code"], 1, "Big picture."),
    q(C, "Why keep slack in plans?", ["Laziness", "Absorb unplanned work like incidents without derailing commitments", "Required", "Nothing"], 1, "Buffer."),
    q(C, "Teams at near-100% utilisation experience?", ["Short wait times", "Rapidly growing queues and delays", "No issues", "More innovation"], 1, "Queueing theory."),
    q(C, "Leadership wants a new initiative without dropping anything. Response?", ["Accept", "Show what it would displace or what extra capacity is needed", "Ignore", "Refuse rudely"], 1, "Trade-offs."),
    q(C, "WSJF prioritises by?", ["Size only", "Cost of delay divided by job size", "Alphabet", "Age"], 1, "Weighted shortest job first."),
    q(C, "Strategic fit means?", ["Office layout", "How well work supports company strategy", "Team size", "Tools"], 1, "Alignment."),
    q(C, "Starting many projects at once vs finishing a few first?", ["Start many", "Finish a few first — limits WIP and delivers value sooner", "Same", "Random"], 1, "Stop starting, start finishing."),
    q(C, "Who should decide between competing high-priority projects?", ["The TPM alone", "The accountable business leaders with TPM data", "Developers", "Vendors"], 1, "Decision rights."),
    q(D, "Chronic overtime typically causes?", ["Higher quality", "Lower quality, burnout and attrition", "Faster forever", "Nothing"], 1, "Unsustainable."),
    q(D, "A short crunch before launch is?", ["A plan", "Sometimes necessary but not a sustainable plan", "Always fine", "Illegal"], 1, "Exception."),
    q(D, "Reserving capacity for tech debt (e.g. 15–20%) helps?", ["Nothing", "Keep delivery speed from degrading", "Reduce features permanently", "Add bugs"], 1, "Health."),
    q(D, "Signs of burnout include?", ["High energy", "Missed commitments, rising defects, disengagement", "More ideas", "Fewer meetings"], 1, "Warning signs."),
    q(D, "Sustainable pace is an Agile principle meaning?", ["Work slowly", "A pace the team can maintain indefinitely", "No deadlines", "Overtime weekly"], 1, "Manifesto principle."),
    q(D, "Revisit allocation when?", ["Never", "Priorities or availability change", "Annually only", "After failure only"], 1, "Dynamic."),
    q(D, "Learning time in capacity plans?", ["Wasteful", "Investment that improves future capacity", "Illegal", "Unnecessary"], 1, "Growth."),
    q(D, "A team consistently misses commitments. Likely capacity cause?", ["Laziness", "Planning ignores real availability or interruptions", "Too many holidays", "Good estimates"], 1, "Plan realistically."),
    q(A, "Support/interrupt work should be?", ["Ignored", "Measured and reserved in capacity", "Banned", "Doubled"], 1, "Plan for it."),
    q(B, "Allocating 50% of someone to two projects in practice yields?", ["100%", "Less than 100% total due to switching costs", "More than 100%", "Exactly 50/50"], 1, "Switching tax."),
    q(C, "Kanban WIP limits help capacity by?", ["Adding work", "Preventing overload and exposing bottlenecks", "Removing people", "Adding meetings"], 1, "Flow."),
    q(D, "Recognising people's limits builds?", ["Weakness", "Trust and retention", "Overtime", "Nothing"], 1, "Culture."),
    q(A, "Capacity planning should happen?", ["Once", "Each planning cycle (sprint/quarter)", "Never", "After release"], 1, "Regularly."),
    q(B, "Matching tasks to growth goals helps?", ["Nothing", "Development and engagement", "Payroll", "Risk"], 1, "Motivation."),
    q(C, "A capacity heatmap shows?", ["Temperature", "Allocation per person/team over time, highlighting overload", "Bugs", "Revenue"], 1, "Visual."),
    q(D, "Overloaded teams often cut corners on?", ["Nothing", "Testing and quality", "Meetings", "Lunch"], 1, "Quality suffers."),
  ],
};
