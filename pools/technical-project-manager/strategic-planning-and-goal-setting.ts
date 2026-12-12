import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "From Vision to Execution";
const B = "OKRs and KPIs";
const C = "Strategic Analysis Tools";
const D = "Contributing to Strategic Planning";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "strategic-planning-and-goal-setting",
  idPrefix: "tpm.strategy",
  questions: [
    q(A, "A mission statement describes?", ["The future it aspires to", "Why the organisation exists", "Its goals for the quarter", "Its reporting structure"], 1, "Purpose."),
    q(A, "A vision statement describes?", ["The team's daily tasks and routines", "The future the organisation aims to create", "The annual budget for each department", "The names and structure of the teams"], 1, "Aspiration."),
    q(A, "Strategy is?", ["A wish list of good ideas", "Choices about where to play and how to win", "The annual budget for the business", "The delivery schedule for projects"], 1, "Choices."),
    q(A, "A strategy cascade connects?", ["Nothing in particular across the organisation", "Company goals → departments → team roadmaps → projects", "Salaries and pay bands across each organisational level", "The codebase, its services and the teams that own them"], 1, "Alignment."),
    q(A, "Every project should answer?", ["Who is paying for it, and how much it costs?", "Which objective it serves; how success is measured", "What colour the logo and branding will be?", "Who is on holiday while it's being delivered?"], 1, "Purpose."),
    q(A, "A project with outputs but no measurable outcome risks?", ["Nothing in particular", "Being deprioritised or cut", "Faster funding next year", "A promotion for the PM"], 1, "Value unclear."),
    q(A, "Output vs outcome?", ["They're the same thing, with different names", "Output is what you ship; outcome is the change it causes", "Outcome is the code; output is the business result", "Output is revenue; outcome is the feature shipped"], 1, "Difference."),
    q(A, "Linking a platform migration to a reliability OKR helps?", ["Nothing in particular", "Executive support and priority", "Delays to the migration", "Reduced scope for the work"], 1, "Alignment."),
    q(A, "When priorities shift mid-year, roadmaps should?", ["Stay fixed", "Be re-aligned", "Be deleted", "Be hidden"], 1, "Adapt."),
    q(A, "Strategic initiatives are?", ["Daily tasks assigned to each team", "Major efforts that put strategy into action", "Bugs to be fixed this quarter", "Recurring meetings with leadership"], 1, "Big bets."),
    q(B, "An OKR objective should be?", ["A specific metric to hit", "Qualitative and inspiring", "A list of tasks", "A KPI to track"], 1, "Direction."),
    q(B, "Key results should be?", ["Tasks to complete", "Measurable outcomes", "Vague aspirations", "Projects to start"], 1, "Measurable."),
    q(B, "Which is a key result?", ["Launch the new search experience", "Lift search-to-purchase conversion from 12% to 15%", "Hold three search workshops with customers", "Write documentation for the search API"], 1, "Outcome."),
    q(B, "How many key results per objective typically?", ["1", "2–5", "10–20", "50"], 1, "Focused."),
    q(B, "Stretch OKRs aim for roughly?", ["100% achievement", "About 70% achievement", "About 10% achievement", "0% — it's aspirational"], 1, "Ambitious."),
    q(B, "OKRs are commonly set?", ["Once every decade, in a strategy review", "Quarterly, often with annual objectives", "Daily, at each team's stand-up meeting", "Never formally — they're ad hoc"], 1, "Cadence."),
    q(B, "KPIs are?", ["One-off tasks to complete this quarter", "Ongoing measures of health/performance", "Qualitative, inspiring objectives", "Projects within the portfolio"], 1, "Health metrics."),
    q(B, "Leading indicators?", ["Report past results", "Predict future outcomes", "Are lagging", "Are irrelevant"], 1, "Predictive."),
    q(B, "Lagging indicators?", ["Predict future outcomes", "Measure results after the fact", "Are the same as leading indicators", "Are inputs to the process"], 1, "Results."),
    q(B, "Trial signups (for future revenue) are a?", ["Lagging indicator", "Leading indicator", "Objective", "Task"], 1, "Predictive."),
    q(B, "Quarterly revenue is a?", ["Leading indicator", "Lagging indicator", "Objective", "Input"], 1, "Result."),
    q(B, "Committed vs aspirational OKRs?", ["They're the same thing in practice", "Committed: fully met; aspirational: stretch", "Aspirational ones must always hit 100%", "Committed ones are optional extras"], 1, "Types."),
    q(C, "SWOT stands for?", ["Speed, Work, Output, Time", "Strengths, Weaknesses, Opportunities, Threats", "Strategy, Win, Own, Track", "Scope, Workload, Objectives, Timeline"], 1, "Analysis."),
    q(C, "In SWOT, strengths and weaknesses are?", ["External", "Internal", "Financial only", "Future"], 1, "Internal."),
    q(C, "In SWOT, opportunities and threats are?", ["Internal", "External", "Personal", "Historical"], 1, "External."),
    q(C, "PESTLE examines?", ["Internal processes and team workflows across the business", "Political, Economic, Social, Technological, Legal, Environmental", "Team skills, capabilities and training needs across departments", "Budgets, financial controls and spending across the year"], 1, "Macro environment."),
    q(C, "The Balanced Scorecard perspectives?", ["Financial measures, and nothing else", "Financial, customer, internal process, learning & growth", "Sales and marketing measures, and nothing else", "Cost and time measures for projects, and nothing else"], 1, "Four views."),
    q(C, "WSJF formula?", ["Size ÷ cost of delay", "Cost of delay ÷ job size", "Value × size", "Effort − value"], 1, "Weighted shortest job first."),
    q(C, "RICE stands for?", ["Revenue, Income, Cost, Effort", "Reach, Impact, Confidence, Effort", "Risk, Issue, Change, Event", "None"], 1, "Prioritisation."),
    q(C, "RICE score formula?", ["Reach + Impact + Confidence + Effort", "(Reach × Impact × Confidence) ÷ Effort", "(Reach × Effort) ÷ (Impact × Confidence)", "Impact × Confidence − Effort ÷ Reach"], 1, "Score."),
    q(C, "Feature: reach 2,000, impact 2, confidence 0.5, effort 2. RICE?", ["4,000", "1,000", "2,000", "500"], 1, "2000×2×0.5/2."),
    q(C, "Cost of delay means?", ["The total cost of the project", "Value lost by delivering later", "Overtime paid to hit a date", "Contract penalties, and only those"], 1, "Economic urgency."),
    q(C, "A value vs effort matrix favours?", ["High effort, low value items", "High value, low effort ('quick wins')", "Low value items of any effort", "Items chosen at random"], 1, "Quick wins."),
    q(C, "Porter's Five Forces analyses?", ["Team dynamics and morale", "Industry competitiveness", "Budgets and spending", "Code quality"], 1, "Competition."),
    q(D, "TPMs contribute to strategic planning by bringing?", ["Opinions, and nothing more substantial", "Delivery realism: capacity, dependencies, risk", "Nothing much at that early stage of planning", "Marketing input on messaging and positioning"], 1, "Feasibility."),
    q(D, "Translating strategy into roadmaps involves?", ["Nothing beyond the strategy itself", "Milestones, sequencing and trade-offs", "Hiring plans, and nothing else", "Budgets, and nothing else"], 1, "Execution."),
    q(D, "Benefits realisation tracks?", ["Costs incurred against the approved budget", "Whether promised outcomes actually happen post-launch", "Team velocity over the life of the project", "Bug counts raised after the release went out"], 1, "Value delivered."),
    q(D, "Strategy should be treated as?", ["A fixed contract with the board", "A hypothesis to test and adjust", "A secret for senior leaders", "An optional guide for teams"], 1, "Adaptive."),
    q(D, "When strategic assumptions change, plans should?", ["Stay the same", "Be revisited", "Be deleted", "Be hidden"], 1, "Re-plan."),
    q(D, "A roadmap communicates?", ["Exact dates for every single item", "Direction, priorities and themes over time", "The code to be written for each feature", "Salaries and budgets for the teams"], 1, "Direction."),
    q(D, "Why make trade-offs visible during planning?", ["To start the arguments early in the cycle", "So leaders knowingly choose what not to do", "Because the PMO requires a trade-off log", "To delay the decisions until next quarter"], 1, "Informed choices."),
    q(D, "Saying 'no' to good ideas is part of strategy because?", ["It isn't — every good idea fits", "Focus requires choosing what not to do", "It's a legal requirement", "It's easier than saying yes"], 1, "Focus."),
    q(B, "Vanity metrics are?", ["Useful outcome measures for decisions", "Numbers that look good but don't inform decisions", "Key performance indicators for team health", "Objectives and key results for the quarter"], 1, "Avoid."),
    q(B, "OKRs graded 1.0 every quarter may mean?", ["Perfect execution by the team", "The goals weren't ambitious enough", "The team is underperforming", "Nothing in particular"], 1, "Sandbagging."),
    q(A, "A north star metric is?", ["Any KPI that the product team tracks", "The one metric that best captures customer value", "Revenue, and only revenue, for the business", "Total headcount across the whole company"], 1, "Focus metric."),
    q(D, "Portfolio reviews help?", ["Nothing in particular for leadership", "Re-prioritise investment across projects", "Hire new staff for each of the teams", "Write code for the projects in flight"], 1, "Governance."),
    q(C, "SWOT 'threat' example?", ["A strong, experienced engineering team", "A new competitor entering the market", "Strong loyalty to the brand", "A large portfolio of patents"], 1, "External negative."),
    q(C, "SWOT 'weakness' example?", ["Growth in the market", "Outdated legacy architecture", "A new regulation coming in", "A competitor leaving the market"], 1, "Internal negative."),
    q(D, "Measuring outcomes after launch requires?", ["Nothing in particular beyond the launch itself", "Baselines and instrumentation defined before launch", "Luck with the timing of the launch window", "Customer surveys after launch, and nothing else"], 1, "Plan measurement."),
    q(A, "Tactics differ from strategy because?", ["They're the same thing", "Tactics are specific actions that execute the strategy", "Tactics are long-term; strategy is short-term", "Strategy is the daily work; tactics are the vision"], 1, "Levels."),
  ],
};
