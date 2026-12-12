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
    q(A, "Which goal is SMART?", ["Get noticeably better at writing tests across the whole codebase this year", "Raise billing-service unit coverage from 40% to 70% by end of Q2", "Be more proactive in planning, reviews and stand-ups with the team", "Do great work on every project, every quarter, without exception"], 1, "Specific and measurable."),
    q(A, "OKR stands for?", ["Objectives and Key Results", "Outcomes and Key Ratings", "Operational Key Requirements", "Overall Knowledge Review"], 0, "Goal framework."),
    q(A, "In OKRs, key results should be?", ["Tasks", "Measurable outcomes", "Vague aspirations", "Job titles"], 1, "Outcomes."),
    q(A, "Why assess the 'how' as well as the 'what'?", ["It's bureaucracy that HR requires for every review", "Results achieved through damaging behaviour harm the team", "Employment law requires behaviour to be rated", "There's no real reason beyond completeness"], 1, "Behaviours matter."),
    q(A, "Documenting expectations by role and level helps?", ["Nothing beyond paperwork for HR", "People understand what good looks like at their level", "It only helps the payroll team set salaries", "It only helps the recruiters write job ads"], 1, "Clarity."),
    q(A, "When should expectations be set?", ["At the annual review, once the year is over", "At the start of a role or period, and revisited", "Never formally — people should just know", "Only after problems start to appear"], 1, "Upfront."),
    q(A, "An engineer is surprised to hear they're underperforming. Root cause?", ["They're lazy and haven't been paying attention", "Expectations and feedback weren't clear or regular", "Just bad luck with which projects they were given", "HR didn't send them the right documents"], 1, "No surprises."),
    q(A, "Aligning individual goals to team OKRs ensures?", ["Nothing in particular for the team", "Individual work supports broader objectives", "More meetings to track each goal", "Higher pay for people who hit them"], 1, "Alignment."),
    q(A, "Stretch OKRs typically aim for about?", ["100% achievement", "70% achievement", "10%", "200%"], 1, "Ambitious."),
    q(B, "Effective feedback is?", ["Delayed until the review, and kept general", "Timely, specific, behaviour-focused, actionable", "Personal, so it really lands with them", "Anonymous, so nobody feels awkward"], 1, "Qualities."),
    q(B, "SBI stands for?", ["Strengths, Behaviours, Improvements", "Situation, Behaviour, Impact", "Skills, Background, Interests", "None"], 1, "Feedback model."),
    q(B, "Which is behaviour-focused?", ["You're careless with the work you submit for review", "In the last two PRs, new endpoints had no tests", "You're lazy about testing compared with the others", "You just don't care about the quality of your code"], 1, "Observable."),
    q(B, "Where should critical feedback usually be given?", ["Publicly", "Privately", "By email to the team", "In a retro"], 1, "Praise publicly, critique privately."),
    q(B, "Radical Candor means?", ["Brutal honesty, whatever the impact on people", "Caring personally while challenging directly", "Avoiding conflict to keep the team happy", "Giving praise, and only praise"], 1, "Kim Scott."),
    q(B, "Ruinous empathy (Radical Candor) is?", ["The ideal balance of personal care and challenge", "Caring but not challenging — withholding needed feedback", "Being harsh and direct without caring about the person", "Manipulating people with insincere, strategic praise"], 1, "Too soft."),
    q(B, "Obnoxious aggression is?", ["The ideal balance of care and challenge", "Challenging without caring", "Staying silent to avoid conflict", "Giving praise, and only praise"], 1, "Too harsh."),
    q(B, "Why give feedback soon after the event?", ["Company rules require it", "Details are fresh, so it can be acted on", "It keeps the message shorter", "HR policy requires same-day feedback"], 1, "Timely."),
    q(B, "Main venue for regular feedback?", ["Annual review", "One-on-ones", "All-hands", "Email"], 1, "Ongoing."),
    q(B, "Should managers ask for feedback themselves?", ["No", "Yes — and act on it", "Only from bosses", "Never"], 1, "Model it."),
    q(B, "Positive (reinforcing) feedback is useful because?", ["It isn't useful — only critique helps", "It tells people what to keep doing", "HR requires a positive comment", "It fills time in one-to-ones"], 1, "Reinforce."),
    q(B, "The 'feedback sandwich' is often criticised because?", ["It's too short to be useful", "The critical message gets diluted or missed", "It's far too direct for most people", "It's illegal in some countries"], 1, "Mixed signals."),
    q(C, "Should a performance review contain surprises?", ["Yes — that's what reviews are for", "No — feedback should have been continuous", "Sometimes, if the manager is busy", "Always, to keep people alert"], 1, "No surprises."),
    q(C, "Recency bias in reviews means?", ["Older events dominate the rating", "Recent events are over-weighted", "There's no bias at all involved", "Everyone gets a positive rating"], 1, "Review the whole period."),
    q(C, "360-degree feedback gathers input from?", ["Only the line manager, as the main assessor", "Peers, reports, stakeholders and the manager", "Customers, and only customers, through surveys", "HR, and only HR, using the attendance records"], 1, "Multiple sources."),
    q(C, "Calibration meetings aim to?", ["Raise everyone's rating to keep morale up", "Make ratings consistent and fair across managers", "Lower ratings to fit the budget for raises", "Skip individual reviews for the year"], 1, "Consistency."),
    q(C, "Halo effect is?", ["Rating everyone low to be safe", "One positive trait colouring the whole assessment", "Over-weighting the most recent events", "Rating everyone leniently to avoid conflict"], 1, "Bias."),
    q(C, "Central tendency bias is?", ["Rating people at the extremes", "Rating everyone as average", "Rating people by their age", "One trait colouring everything"], 1, "Avoiding differentiation."),
    q(C, "Evidence for reviews should come from?", ["Memory of the year, and nothing else", "Notes, outcomes and feedback across the period", "Gossip and impressions from around the office", "Guesswork based on the most recent sprint"], 1, "Data."),
    q(C, "Horn effect is?", ["A positive halo from one strength", "One negative trait colouring everything", "Over-weighting recent events", "Rating everyone leniently"], 1, "Negative halo."),
    q(C, "Separating development conversations from compensation helps because?", ["Company rules require two separate meetings each year", "People hear feedback better when pay isn't the focus", "It keeps both meetings shorter for the manager", "HR requires them to be held by different people"], 1, "Focus."),
    q(C, "Continuous performance management means?", ["Rating people every single day on a dashboard", "Frequent check-ins and feedback, not just annual", "No reviews of any kind, only informal chats", "Monthly formal reviews that can lead to firing"], 1, "Ongoing."),
    q(D, "First step with underperformance?", ["Fire", "Diagnose the cause", "Ignore", "PIP immediately"], 1, "Understand why."),
    q(D, "Possible causes of underperformance?", ["Laziness on the person's part, and nothing else at all", "Unclear goals, skill gaps, resources, personal issues, motivation", "A skills gap for the role, and nothing else beyond that", "Low pay compared with the market, and nothing else"], 1, "Many causes."),
    q(D, "A PIP is?", ["A bonus paid out for strong performance", "A Performance Improvement Plan with goals, support, timeline", "A promotion that comes with extra responsibilities", "A paid holiday to recover from stress at work"], 1, "Formal plan."),
    q(D, "A fair PIP includes?", ["Vague goals so there's flexibility", "Specific goals, support, a timeline, check-ins", "Criteria kept secret from the employee", "No documentation, to keep it informal"], 1, "Fairness."),
    q(D, "Who should be involved in a PIP?", ["Only the employee", "The manager and HR", "The team", "Customers"], 1, "Process and policy."),
    q(D, "Why document performance conversations?", ["Because managers distrust their staff", "Fairness, clarity, and a record if decisions follow", "Jira requires a record of every conversation", "There's no real reason to document them"], 1, "Records."),
    q(D, "A skill gap is best addressed by?", ["Criticism until the gap closes", "Training, mentoring or pairing", "Ignoring it until the review", "A demotion to a junior role"], 1, "Support."),
    q(D, "A personal crisis affects an engineer's work. Manager should?", ["Ignore it and keep expectations the same", "Show empathy, offer support, adjust temporarily", "Start a performance improvement plan", "Let them go, to protect delivery"], 1, "Humanity."),
    q(D, "Recognition is?", ["Expensive and hard to do well", "A powerful, low-cost motivator", "Unnecessary for professionals", "Only meaningful if it's monetary"], 1, "Motivation."),
    q(D, "Consistency in handling performance matters because?", ["Rules are rules, whatever the circumstances", "Inconsistency is unfair and creates legal risk", "It makes the process faster for managers", "There's no real reason beyond tidiness"], 1, "Fairness."),
    q(D, "Coaching an underperformer involves?", ["Telling them clearly that they're bad at the job", "Agreeing goals, exploring obstacles, providing support", "Ignoring the problem until it resolves itself", "Criticising them publicly as a warning to others"], 1, "Supportive."),
    q(A, "Leading vs lagging performance indicators?", ["They're the same type of indicator", "Leading predict outcomes; lagging report results", "Leading report the past; lagging predict the future", "Lagging predict outcomes; leading report results"], 1, "Timing."),
    q(B, "When receiving feedback, a good response is?", ["Defend yourself and your work straight away", "Listen, ask clarifying questions, thank them", "Ignore it quietly if you happen to disagree", "Argue each point in turn until they concede"], 1, "Openness."),
    q(C, "Self-assessments in reviews help?", ["Nothing beyond paperwork", "Surface the employee's view and gaps in understanding", "Replace the manager's assessment entirely", "Lower the ratings people receive"], 1, "Dialogue."),
    q(D, "High performers also need?", ["Nothing extra — they're already doing well", "Challenge, recognition and growth opportunities", "Less attention, so others can have more of it", "More overtime, to keep them busy and engaged"], 1, "Retention."),
    q(B, "Feedback about a specific behaviour is more actionable than?", ["SBI-style feedback", "Comments on personality", "Concrete examples", "Data and metrics"], 1, "Actionable."),
    q(A, "Unclear priorities lead to?", ["Sharper focus on what matters", "People optimising for the wrong things", "Better results across the board", "Nothing in particular"], 1, "Misalignment."),
    q(C, "Forced ranking (stack ranking) is criticised for?", ["Being too fair to everyone", "Harming collaboration and morale", "Being far too lenient on ratings", "Nothing — it's widely praised"], 1, "Competition."),
  ],
};
