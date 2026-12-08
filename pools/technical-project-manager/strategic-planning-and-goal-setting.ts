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
    q(A, "A mission statement describes?", ["Future aspiration", "Why the organisation exists", "Quarterly goals", "Org chart"], 1, "Purpose."),
    q(A, "A vision statement describes?", ["Daily tasks", "The future the organisation aims to create", "Budget", "Team names"], 1, "Aspiration."),
    q(A, "Strategy is?", ["A wish list", "Choices about where to play and how to win", "A budget", "A schedule"], 1, "Choices."),
    q(A, "A strategy cascade connects?", ["Nothing", "Company goals → department goals → team roadmaps → projects", "Salaries", "Code"], 1, "Alignment."),
    q(A, "Every project should answer?", ["Who's paying?", "Which objective it serves and how success is measured", "What colour?", "Who's on holiday?"], 1, "Purpose."),
    q(A, "A project with outputs but no measurable outcome risks?", ["Nothing", "Being deprioritised or cut", "Faster funding", "Promotion"], 1, "Value unclear."),
    q(A, "Output vs outcome?", ["Same", "Output is what you ship; outcome is the change it causes", "Outcome is code", "Output is revenue"], 1, "Difference."),
    q(A, "Linking a platform migration to a reliability OKR helps?", ["Nothing", "Secure executive support and priority", "Delay", "Reduce scope"], 1, "Alignment."),
    q(A, "When priorities shift mid-year, roadmaps should?", ["Stay fixed", "Be re-aligned", "Be deleted", "Be hidden"], 1, "Adapt."),
    q(A, "Strategic initiatives are?", ["Daily tasks", "Major efforts that implement strategy", "Bugs", "Meetings"], 1, "Big bets."),
    q(B, "An OKR objective should be?", ["A metric", "Qualitative and inspiring", "A task list", "A KPI"], 1, "Direction."),
    q(B, "Key results should be?", ["Tasks", "Measurable outcomes", "Vague", "Projects"], 1, "Measurable."),
    q(B, "Which is a key result?", ["Launch new search", "Increase search-to-purchase conversion from 12% to 15%", "Hold workshops", "Write docs"], 1, "Outcome."),
    q(B, "How many key results per objective typically?", ["1", "2–5", "10–20", "50"], 1, "Focused."),
    q(B, "Stretch OKRs aim for roughly?", ["100%", "70% achievement", "10%", "0%"], 1, "Ambitious."),
    q(B, "OKRs are commonly set?", ["Every decade", "Quarterly (often with annual objectives)", "Daily", "Never"], 1, "Cadence."),
    q(B, "KPIs are?", ["One-off tasks", "Ongoing measures of health/performance", "Objectives", "Projects"], 1, "Health metrics."),
    q(B, "Leading indicators?", ["Report past results", "Predict future outcomes", "Are lagging", "Are irrelevant"], 1, "Predictive."),
    q(B, "Lagging indicators?", ["Predict outcomes", "Measure results after the fact", "Are leading", "Are inputs"], 1, "Results."),
    q(B, "Trial signups (for future revenue) are a?", ["Lagging indicator", "Leading indicator", "Objective", "Task"], 1, "Predictive."),
    q(B, "Quarterly revenue is a?", ["Leading indicator", "Lagging indicator", "Objective", "Input"], 1, "Result."),
    q(B, "Committed vs aspirational OKRs?", ["Same", "Committed are expected to be fully met; aspirational are stretch", "Aspirational must be 100%", "Committed are optional"], 1, "Types."),
    q(C, "SWOT stands for?", ["Speed, Work, Output, Time", "Strengths, Weaknesses, Opportunities, Threats", "Strategy, Win, Own, Track", "None"], 1, "Analysis."),
    q(C, "In SWOT, strengths and weaknesses are?", ["External", "Internal", "Financial only", "Future"], 1, "Internal."),
    q(C, "In SWOT, opportunities and threats are?", ["Internal", "External", "Personal", "Historical"], 1, "External."),
    q(C, "PESTLE examines?", ["Internal processes", "Political, Economic, Social, Technological, Legal, Environmental factors", "Team skills", "Budgets"], 1, "Macro environment."),
    q(C, "The Balanced Scorecard perspectives?", ["Only financial", "Financial, customer, internal process, learning & growth", "Sales, marketing", "Cost, time"], 1, "Four views."),
    q(C, "WSJF formula?", ["Size ÷ cost of delay", "Cost of delay ÷ job size", "Value × size", "Effort − value"], 1, "Weighted shortest job first."),
    q(C, "RICE stands for?", ["Revenue, Income, Cost, Effort", "Reach, Impact, Confidence, Effort", "Risk, Issue, Change, Event", "None"], 1, "Prioritisation."),
    q(C, "RICE score formula?", ["R + I + C + E", "(Reach × Impact × Confidence) ÷ Effort", "Effort ÷ Reach", "Impact − Effort"], 1, "Score."),
    q(C, "Feature: reach 2,000, impact 2, confidence 0.5, effort 2. RICE?", ["4,000", "1,000", "2,000", "500"], 1, "2000×2×0.5/2."),
    q(C, "Cost of delay means?", ["Project cost", "Value lost by delivering later", "Overtime", "Penalties only"], 1, "Economic urgency."),
    q(C, "A value vs effort matrix favours?", ["High effort, low value", "High value, low effort ('quick wins')", "Low value", "Random"], 1, "Quick wins."),
    q(C, "Porter's Five Forces analyses?", ["Team dynamics", "Industry competitiveness", "Budgets", "Code quality"], 1, "Competition."),
    q(D, "TPMs contribute to strategic planning by bringing?", ["Opinions only", "Delivery realism: capacity, dependencies and risk", "Nothing", "Marketing"], 1, "Feasibility."),
    q(D, "Translating strategy into roadmaps involves?", ["Nothing", "Milestones, sequencing and trade-offs", "Hiring only", "Budgets only"], 1, "Execution."),
    q(D, "Benefits realisation tracks?", ["Costs", "Whether promised outcomes actually happen after launch", "Velocity", "Bugs"], 1, "Value delivered."),
    q(D, "Strategy should be treated as?", ["Fixed contract", "A hypothesis to test and adjust", "Secret", "Optional"], 1, "Adaptive."),
    q(D, "When strategic assumptions change, plans should?", ["Stay the same", "Be revisited", "Be deleted", "Be hidden"], 1, "Re-plan."),
    q(D, "A roadmap communicates?", ["Exact dates for everything", "Direction, priorities and themes over time", "Code", "Salaries"], 1, "Direction."),
    q(D, "Why make trade-offs visible during planning?", ["To argue", "So leaders choose knowingly what not to do", "Required", "To delay"], 1, "Informed choices."),
    q(D, "Saying 'no' to good ideas is part of strategy because?", ["It isn't", "Focus requires choosing what not to do", "Legal", "Easy"], 1, "Focus."),
    q(B, "Vanity metrics are?", ["Useful outcomes", "Numbers that look good but don't inform decisions", "KPIs", "OKRs"], 1, "Avoid."),
    q(B, "OKRs graded 1.0 every quarter may mean?", ["Perfect", "Goals weren't ambitious enough", "Bad team", "Nothing"], 1, "Sandbagging."),
    q(A, "A north star metric is?", ["Any KPI", "A single metric that best captures the value delivered to customers", "Revenue only", "Headcount"], 1, "Focus metric."),
    q(D, "Portfolio reviews help?", ["Nothing", "Re-prioritise investments across projects", "Hire", "Code"], 1, "Governance."),
    q(C, "SWOT 'threat' example?", ["Strong engineering team", "A new competitor entering the market", "Brand loyalty", "Patents"], 1, "External negative."),
    q(C, "SWOT 'weakness' example?", ["Market growth", "Outdated legacy architecture", "New regulation", "Competitor exit"], 1, "Internal negative."),
    q(D, "Measuring outcomes after launch requires?", ["Nothing", "Baselines and instrumentation defined before launch", "Luck", "Surveys only"], 1, "Plan measurement."),
    q(A, "Tactics differ from strategy because?", ["Same", "Tactics are specific actions to execute the strategy", "Tactics are long-term", "Strategy is daily"], 1, "Levels."),
  ],
};
