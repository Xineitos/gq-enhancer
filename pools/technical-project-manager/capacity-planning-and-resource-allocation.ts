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
    q(A, "Basic capacity formula?", ["People × salary × days in the sprint", "People × available days × productive hours per day", "Story points × open bugs × sprint length", "Working days × meetings × team members"], 1, "Availability."),
    q(A, "What should be subtracted from raw capacity?", ["Nothing — plan using the raw contracted hours", "Holidays, PTO, training, on-call, recurring meetings", "Lunch breaks and coffee breaks, and nothing else", "Weekends and public holidays, counted twice to be safe"], 1, "Real availability."),
    q(A, "What is a focus factor?", ["The team's general mood and energy", "Share of time left for planned work after interruptions", "A bonus multiplier applied to fast delivery", "A KPI that leadership sets for each team"], 1, "Often 60–80%."),
    q(A, "4 engineers × 10 days × 6 hours = ?", ["60", "240", "400", "24"], 1, "Raw hours."),
    q(A, "240 hours with a 75% focus factor gives?", ["240", "180", "120", "200"], 1, "240 × 0.75."),
    q(A, "Why not plan to 100% of hours?", ["It encourages people to work slowly", "Interruptions, support and switching always happen", "Employment law forbids planning to 100%", "It's fine — teams should plan to 100%"], 1, "Realism."),
    q(A, "In Agile, capacity can be expressed as?", ["The salaries of each member of the team", "Story points from velocity, adjusted for availability", "Lines of code written in each previous sprint", "Tickets closed by the team in the previous year"], 1, "Velocity-based."),
    q(A, "Next sprint, one of five engineers is out. Rough capacity adjustment?", ["None", "About 20% lower", "50% lower", "Double"], 1, "1/5 fewer."),
    q(A, "On-call rotations should be?", ["Ignored in sprint planning", "Subtracted from planned capacity", "Doubled in the capacity plan", "Added on top of capacity"], 1, "Real load."),
    q(A, "Meetings take 8 hours per person per sprint. Effect?", ["No real effect", "Reduces productive capacity", "Increases velocity", "Counts as feature work"], 1, "Overhead."),
    q(A, "Planned vs actual capacity tracking helps?", ["Assigning blame for misses", "Improving future plans", "Calculating payroll", "Nothing useful"], 1, "Calibration."),
    q(A, "New team members' capacity in their first weeks is?", ["Full capacity from their very first day", "Reduced while ramping up — and using mentor time", "Double, thanks to their fresh energy and focus", "Zero for the whole of their first month"], 1, "Ramp-up."),
    q(B, "Resource allocation should be based on?", ["Seniority, and nothing else", "Priority, skills and availability", "Alphabetical order of names", "A random draw"], 1, "Fit."),
    q(B, "A skills matrix shows?", ["Salaries and grades across the team", "Who has which skills, and how deep", "The reporting lines in the org chart", "The risks recorded for the project"], 1, "Capabilities."),
    q(B, "Only one engineer understands the billing system. This is?", ["An efficient use of expertise", "A single point of failure", "The ideal set-up", "A useful KPI"], 1, "Bus factor."),
    q(B, "How to reduce a single point of failure?", ["Ignore it — that engineer is reliable", "Pairing, documentation and knowledge transfer", "Replace that engineer with a contractor", "Hire a second person later in the year"], 1, "Spread knowledge."),
    q(B, "Assigning one person to five projects causes?", ["Better efficiency overall", "Heavy context-switching losses", "Better focus on each", "Nothing noticeable"], 1, "Multitasking cost."),
    q(B, "Resource levelling?", ["Changes people's salaries to balance load", "Moves tasks to fix over-allocation, maybe extending the end", "Removes people from the project to cut the overload", "Adds scope to fill the gaps left in the schedule"], 1, "May move dates."),
    q(B, "Resource smoothing?", ["Extends the end date to fit everything", "Adjusts within float; the end date holds", "Hires extra staff to cover the peaks", "Cuts scope until the load is even"], 1, "Within float."),
    q(B, "A RACI chart clarifies?", ["Budgets and costs for each project phase", "Responsible, Accountable, Consulted, Informed", "The schedule and order of each task", "Salaries and grades for each role"], 1, "Roles."),
    q(B, "Two projects need the same DBA in March. Options?", ["Ignore the clash and hope it resolves itself", "Sequence work, train another person, or re-prioritise", "Double-book the DBA and say nothing about it", "Cancel both projects until the DBA is free"], 1, "Resolve conflict."),
    q(B, "Over-allocation means?", ["People who are under-used", "More work than the time available", "Someone who's away on holiday", "Someone who's fully trained"], 1, "Overload."),
    q(B, "Contractors can help capacity but bring?", ["No extra cost or effort at all", "Onboarding time, knowledge-retention and cost issues", "No risk to the project's delivery", "Instant full velocity from their first day"], 1, "Trade-offs."),
    q(B, "Brooks's Law warns?", ["Add people early on so you go faster", "Adding people to a late project can make it later", "Remove people from a project to speed it up", "Never hire anyone while a project is running"], 1, "Ramp-up and communication."),
    q(C, "Demand exceeds capacity. TPM should?", ["Accept everything that's asked of the team", "Make trade-offs explicit; get leaders to prioritise", "Plan for permanent weekend work to catch up", "Hide the gap from leadership until it closes"], 1, "Visible choices."),
    q(C, "Cost of delay helps prioritise by?", ["Alphabetical order of the work items", "How much value is lost by waiting", "Effort required, and nothing else", "The team's own preference"], 1, "Economic view."),
    q(C, "A portfolio view shows?", ["A single project's detailed plan", "All work competing for the same people", "Salaries and costs across the teams", "The codebase each team owns"], 1, "Big picture."),
    q(C, "Why keep slack in plans?", ["It's laziness built quietly into the plan", "Absorb unplanned work without derailing commitments", "It's required by every Agile framework in use", "It serves no real purpose in capacity planning"], 1, "Buffer."),
    q(C, "Teams at near-100% utilisation experience?", ["Short wait times for work", "Rapidly growing queues and delays", "No issues at all", "More innovation"], 1, "Queueing theory."),
    q(C, "Leadership wants a new initiative without dropping anything. Response?", ["Accept it quietly and ask the team to work harder", "Show what it would displace or what capacity it needs", "Ignore the request until it eventually goes away", "Refuse it outright without any further discussion"], 1, "Trade-offs."),
    q(C, "WSJF prioritises by?", ["Job size, and nothing else", "Cost of delay divided by job size", "Alphabetical order", "Age of the request"], 1, "Weighted shortest job first."),
    q(C, "Strategic fit means?", ["The office layout and seating plan", "How well work supports the strategy", "The size of the delivery team", "The tools the team uses"], 1, "Alignment."),
    q(C, "Starting many projects at once vs finishing a few first?", ["Start many projects so progress looks visible", "Finish a few first — limits WIP, delivers sooner", "They're the same in terms of overall outcome", "Choose an approach at random each quarter"], 1, "Stop starting, start finishing."),
    q(C, "Who should decide between competing high-priority projects?", ["The TPM, alone, based on gut feel", "Accountable business leaders, using TPM data", "The developers who'll do the work", "The vendors involved in each project"], 1, "Decision rights."),
    q(D, "Chronic overtime typically causes?", ["Higher-quality work over time", "Lower quality, burnout and attrition", "Faster delivery for good", "Nothing noticeable in the team"], 1, "Unsustainable."),
    q(D, "A short crunch before launch is?", ["A sound plan for every major launch", "Sometimes needed, but not a sustainable plan", "Always fine for any experienced team", "Illegal in most countries' labour law"], 1, "Exception."),
    q(D, "Reserving capacity for tech debt (e.g. 15–20%) helps?", ["Nothing", "Keep delivery speed from degrading", "Reduce features permanently", "Add bugs"], 1, "Health."),
    q(D, "Signs of burnout include?", ["High energy and plenty of enthusiasm", "Missed commitments, rising defects, disengagement", "Lots of new ideas raised in meetings", "Fewer meetings on the calendar each week"], 1, "Warning signs."),
    q(D, "Sustainable pace is an Agile principle meaning?", ["Work slowly at all times to avoid stress", "A pace the team can keep up indefinitely", "No deadlines ever, only goals", "Overtime every week, but planned"], 1, "Manifesto principle."),
    q(D, "Revisit allocation when?", ["Never, once the plan is agreed", "When priorities or availability change", "Annually, at budget time, and only then", "Only after something has gone wrong"], 1, "Dynamic."),
    q(D, "Learning time in capacity plans?", ["Wasted time that delays delivery", "An investment in future capacity", "Not allowed during delivery", "Unnecessary for senior staff"], 1, "Growth."),
    q(D, "A team consistently misses commitments. Likely capacity cause?", ["The team is lazy or disengaged", "Plans ignore real availability or interruptions", "Too many holidays have been booked", "The estimates are consistently too good"], 1, "Plan realistically."),
    q(A, "Support/interrupt work should be?", ["Ignored in sprint planning", "Measured and reserved in capacity", "Banned during the sprint", "Doubled in the plan"], 1, "Plan for it."),
    q(B, "Allocating 50% of someone to two projects in practice yields?", ["A full 100% of effort between them", "Under 100% total, due to switching costs", "More than 100%, thanks to overlap", "Exactly 50/50, as planned"], 1, "Switching tax."),
    q(C, "Kanban WIP limits help capacity by?", ["Adding more work items onto the board", "Preventing overload; exposing bottlenecks", "Removing people from the busiest team", "Adding more status meetings each day"], 1, "Flow."),
    q(D, "Recognising people's limits builds?", ["An impression of weakness", "Trust and retention", "More overtime", "Nothing in particular"], 1, "Culture."),
    q(A, "Capacity planning should happen?", ["Once, at the very start of the project", "Each planning cycle (sprint/quarter)", "Never, if the work stays steady", "Only after each release ships"], 1, "Regularly."),
    q(B, "Matching tasks to growth goals helps?", ["Nothing in particular", "Development and engagement", "Payroll accuracy", "Risk reduction"], 1, "Motivation."),
    q(C, "A capacity heatmap shows?", ["Office temperature across the day", "Allocation per person over time, showing overload", "Bug counts for each team per sprint", "Revenue generated by each team per quarter"], 1, "Visual."),
    q(D, "Overloaded teams often cut corners on?", ["Nothing — they cope", "Testing and quality", "Meetings", "Lunch breaks"], 1, "Quality suffers."),
  ],
};
