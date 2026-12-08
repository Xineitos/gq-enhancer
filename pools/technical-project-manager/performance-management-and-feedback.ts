import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Setting Clear Expectations";
const B = "Giving Feedback";
const C = "Performance Reviews";
const D = "Coaching and Underperformance";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "performance-management-and-feedback",
  idPrefix: "tpm.perf",
  questions: [
    q(A, "What does SMART stand for?", ["Simple, Meaningful, Agile, Real, True", "Specific, Measurable, Achievable, Relevant, Time-bound", "Strategic, Managed, Aligned, Rated, Tracked", "None"], 1, "Goal criteria."),
    q(A, "Which goal is SMART?", ["Get better at testing", "Raise unit test coverage on the billing service from 40% to 70% by end of Q2", "Be more proactive", "Do great work"], 1, "Specific and measurable."),
    q(A, "OKR stands for?", ["Objectives and Key Results", "Outcomes and Key Ratings", "Operational Key Requirements", "Overall Knowledge Review"], 0, "Goal framework."),
    q(A, "In OKRs, key results should be?", ["Tasks", "Measurable outcomes", "Vague aspirations", "Job titles"], 1, "Outcomes."),
    q(A, "Why assess the 'how' as well as the 'what'?", ["Bureaucracy", "Results achieved by damaging behaviour harm the team", "Required by law", "No reason"], 1, "Behaviours matter."),
    q(A, "Documenting expectations by role and level helps?", ["Nothing", "People understand what good looks like", "Payroll only", "Hiring only"], 1, "Clarity."),
    q(A, "When should expectations be set?", ["At the annual review", "At the start of a role or period, and revisited", "Never", "After problems"], 1, "Upfront."),
    q(A, "An engineer is surprised to hear they're underperforming. Root cause?", ["They're lazy", "Expectations and feedback weren't clear or regular", "Bad luck", "HR"], 1, "No surprises."),
    q(A, "Aligning individual goals to team OKRs ensures?", ["Nothing", "Individual work supports broader objectives", "More meetings", "Higher pay"], 1, "Alignment."),
    q(A, "Stretch OKRs typically aim for about?", ["100% achievement", "70% achievement", "10%", "200%"], 1, "Ambitious."),
    q(B, "Effective feedback is?", ["Delayed and general", "Timely, specific, behaviour-focused and actionable", "Personal", "Anonymous only"], 1, "Qualities."),
    q(B, "SBI stands for?", ["Strengths, Behaviours, Improvements", "Situation, Behaviour, Impact", "Skills, Background, Interests", "None"], 1, "Feedback model."),
    q(B, "Which is behaviour-focused?", ["You're careless", "In the last two PRs, tests were missing for new endpoints", "You're lazy", "You don't care"], 1, "Observable."),
    q(B, "Where should critical feedback usually be given?", ["Publicly", "Privately", "By email to the team", "In a retro"], 1, "Praise publicly, critique privately."),
    q(B, "Radical Candor means?", ["Brutal honesty", "Caring personally while challenging directly", "Avoiding conflict", "Only praise"], 1, "Kim Scott."),
    q(B, "Ruinous empathy (Radical Candor) is?", ["Ideal", "Caring but not challenging — withholding needed feedback", "Being harsh", "Manipulation"], 1, "Too soft."),
    q(B, "Obnoxious aggression is?", ["Ideal", "Challenging without caring", "Silence", "Praise"], 1, "Too harsh."),
    q(B, "Why give feedback soon after the event?", ["Rules", "Details are fresh and it can be acted on", "Shorter", "Required"], 1, "Timely."),
    q(B, "Main venue for regular feedback?", ["Annual review", "One-on-ones", "All-hands", "Email"], 1, "Ongoing."),
    q(B, "Should managers ask for feedback themselves?", ["No", "Yes — and act on it", "Only from bosses", "Never"], 1, "Model it."),
    q(B, "Positive (reinforcing) feedback is useful because?", ["It isn't", "It tells people what to keep doing", "Required", "Fills time"], 1, "Reinforce."),
    q(B, "The 'feedback sandwich' is often criticised because?", ["Too short", "The critical message gets diluted or missed", "Too direct", "Illegal"], 1, "Mixed signals."),
    q(C, "Should a performance review contain surprises?", ["Yes", "No — feedback should have been continuous", "Sometimes", "Always"], 1, "No surprises."),
    q(C, "Recency bias in reviews means?", ["Old events dominate", "Recent events are over-weighted", "No bias", "Positive bias"], 1, "Review the whole period."),
    q(C, "360-degree feedback gathers input from?", ["Only the manager", "Peers, reports, stakeholders and the manager", "Customers only", "HR only"], 1, "Multiple sources."),
    q(C, "Calibration meetings aim to?", ["Raise everyone's rating", "Make ratings consistent and fair across managers", "Lower ratings", "Skip reviews"], 1, "Consistency."),
    q(C, "Halo effect is?", ["Rating everyone low", "One positive trait colouring the whole assessment", "Recency", "Leniency"], 1, "Bias."),
    q(C, "Central tendency bias is?", ["Rating extremes", "Rating everyone as average", "Rating by age", "Halo"], 1, "Avoiding differentiation."),
    q(C, "Evidence for reviews should come from?", ["Memory only", "Notes, outcomes and feedback gathered across the period", "Gossip", "Guesswork"], 1, "Data."),
    q(C, "Horn effect is?", ["Positive halo", "One negative trait colouring everything", "Recency", "Leniency"], 1, "Negative halo."),
    q(C, "Separating development conversations from compensation helps because?", ["Rules", "People hear feedback better when pay isn't the focus", "Shorter", "Required"], 1, "Focus."),
    q(C, "Continuous performance management means?", ["Daily ratings", "Frequent check-ins and feedback rather than only annual reviews", "No reviews", "Monthly firing"], 1, "Ongoing."),
    q(D, "First step with underperformance?", ["Fire", "Diagnose the cause", "Ignore", "PIP immediately"], 1, "Understand why."),
    q(D, "Possible causes of underperformance?", ["Only laziness", "Unclear expectations, skill gaps, resources, personal issues or motivation", "Only skill", "Only pay"], 1, "Many causes."),
    q(D, "A PIP is?", ["A bonus", "A Performance Improvement Plan with goals, support and a timeline", "A promotion", "A holiday"], 1, "Formal plan."),
    q(D, "A fair PIP includes?", ["Vague goals", "Specific goals, support provided, timeline and check-ins", "Secret criteria", "No documentation"], 1, "Fairness."),
    q(D, "Who should be involved in a PIP?", ["Only the employee", "The manager and HR", "The team", "Customers"], 1, "Process and policy."),
    q(D, "Why document performance conversations?", ["Distrust", "Fairness, clarity and a record if decisions follow", "Required by Jira", "No reason"], 1, "Records."),
    q(D, "A skill gap is best addressed by?", ["Criticism", "Training, mentoring or pairing", "Ignoring", "Demotion"], 1, "Support."),
    q(D, "A personal crisis affects an engineer's work. Manager should?", ["Ignore", "Show empathy, offer support/resources and adjust temporarily", "Start a PIP", "Fire them"], 1, "Humanity."),
    q(D, "Recognition is?", ["Expensive", "A powerful, low-cost motivator", "Unnecessary", "Only monetary"], 1, "Motivation."),
    q(D, "Consistency in handling performance matters because?", ["Rules", "Inconsistency is unfair and can create legal risk", "Faster", "No reason"], 1, "Fairness."),
    q(D, "Coaching an underperformer involves?", ["Telling them they're bad", "Agreeing goals, exploring obstacles and providing support", "Ignoring", "Public criticism"], 1, "Supportive."),
    q(A, "Leading vs lagging performance indicators?", ["Same", "Leading predict outcomes; lagging report results", "Leading are past", "Lagging are future"], 1, "Timing."),
    q(B, "When receiving feedback, a good response is?", ["Defend immediately", "Listen, ask clarifying questions and thank them", "Ignore", "Argue"], 1, "Openness."),
    q(C, "Self-assessments in reviews help?", ["Nothing", "Surface the employee's perspective and gaps in understanding", "Replace managers", "Lower ratings"], 1, "Dialogue."),
    q(D, "High performers also need?", ["Nothing", "Challenge, recognition and growth opportunities", "Less attention", "More overtime"], 1, "Retention."),
    q(B, "Feedback about a specific behaviour is more actionable than?", ["SBI", "Comments on personality", "Examples", "Data"], 1, "Actionable."),
    q(A, "Unclear priorities lead to?", ["Focus", "People optimising for the wrong things", "Better results", "Nothing"], 1, "Misalignment."),
    q(C, "Forced ranking (stack ranking) is criticised for?", ["Fairness", "Harming collaboration and morale", "Being too lenient", "Nothing"], 1, "Competition."),
  ],
};
