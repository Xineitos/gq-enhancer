import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Leadership Styles";
const B = "Delegating Effectively";
const C = "Empowerment and Autonomy";
const D = "Building Leadership Capacity";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "team-leadership-and-delegation",
  idPrefix: "tpm.lead",
  questions: [
    q(A, "Situational Leadership matches style to?", ["The leader's mood", "The person's competence and commitment for a task", "Company size", "Budget"], 1, "Hersey–Blanchard."),
    q(A, "For someone new to a task with low competence, use?", ["Delegating", "Directing", "Supporting", "Ignoring"], 1, "Clear instructions."),
    q(A, "For someone highly competent and committed, use?", ["Directing", "Delegating", "Coaching", "Micromanaging"], 1, "Hand over."),
    q(A, "Coaching style (Situational Leadership) combines?", ["Low direction, low support", "High direction and high support", "No direction", "Only support"], 1, "Some competence."),
    q(A, "Supporting style suits someone who?", ["Has no skills", "Is capable but lacks confidence", "Is new", "Is leaving"], 1, "Encourage."),
    q(A, "Servant leadership focuses on?", ["Command and control", "Serving the team's needs and removing blockers", "Personal power", "Hierarchy"], 1, "Team first."),
    q(A, "Transformational leadership?", ["Uses rewards only", "Inspires through vision and purpose", "Avoids change", "Micromanages"], 1, "Inspiration."),
    q(A, "Transactional leadership relies on?", ["Vision", "Rewards, penalties and structure", "Autonomy", "Coaching"], 1, "Exchange."),
    q(A, "Is one leadership style always best?", ["Yes", "No — adapt to the person and situation", "Only servant", "Only directive"], 1, "Situational."),
    q(A, "In a production outage, which style is often appropriate?", ["Laissez-faire", "Directive, with clear command", "Consensus on everything", "Delegating everything"], 1, "Crisis."),
    q(A, "Laissez-faire leadership risk?", ["Too much control", "Lack of direction and accountability", "Micromanagement", "Overwork"], 1, "Hands-off."),
    q(B, "Effective delegation means delegating?", ["Only tasks", "Outcomes, with context, constraints and authority", "Only boring work", "Nothing"], 1, "Outcome-focused."),
    q(B, "What should you explain when delegating?", ["Nothing", "Goal, why it matters, constraints, deadline and authority level", "Only the deadline", "Only the task"], 1, "Context."),
    q(B, "Can you delegate accountability?", ["Yes, fully", "You delegate authority, but remain ultimately accountable", "Never delegate", "Only to peers"], 1, "Accountability stays."),
    q(B, "'Decide and inform me' is an example of?", ["No delegation", "A defined authority level", "Micromanagement", "Abdication"], 1, "Decision rights."),
    q(B, "Common delegation mistake?", ["Clear goals", "Taking work back at the first problem", "Check-ins", "Matching skills"], 1, "Undermines."),
    q(B, "Delegating only unpleasant tasks causes?", ["Growth", "Resentment and disengagement", "Motivation", "Nothing"], 1, "Unfair."),
    q(B, "Micromanagement after delegating signals?", ["Trust", "Lack of trust and reduces ownership", "Support", "Clarity"], 1, "Undermines."),
    q(B, "Match delegated tasks to?", ["Random people", "Skills and development goals", "Seniority only", "Friends"], 1, "Fit and growth."),
    q(B, "Agreed check-in points help?", ["Micromanage", "Provide support without hovering", "Delay", "Nothing"], 1, "Balance."),
    q(B, "A TPM who reviews every decision becomes?", ["Efficient", "A bottleneck", "A great leader", "Unnecessary"], 1, "Scale through others."),
    q(B, "Abdication differs from delegation because?", ["It's the same", "Abdication hands off without support or follow-up", "It's better", "It's illegal"], 1, "No support."),
    q(C, "Daniel Pink's three motivators?", ["Money, status, power", "Autonomy, mastery and purpose", "Fear, reward, control", "Salary, bonus, equity"], 1, "Drive."),
    q(C, "Psychological safety means?", ["No conflict", "People feel safe to speak up, admit mistakes and take risks", "Job security", "No feedback"], 1, "Edmondson."),
    q(C, "Google's Project Aristotle found the top predictor of team effectiveness was?", ["Seniority", "Psychological safety", "Salary", "Office space"], 1, "Research."),
    q(C, "How do leaders build psychological safety?", ["Punish mistakes", "Invite input, respond constructively to bad news, admit own mistakes", "Avoid feedback", "Hide information"], 1, "Behaviours."),
    q(C, "Giving teams clear goals but freedom in how to reach them?", ["Chaos", "Empowerment", "Micromanagement", "Abdication"], 1, "Autonomy."),
    q(C, "A team member reports a mistake they made. Best response?", ["Blame", "Thank them, fix it together and learn", "Ignore", "Punish"], 1, "Blameless."),
    q(C, "Blameless postmortems encourage?", ["Hiding errors", "Honest learning from incidents", "Punishment", "Silence"], 1, "Learning culture."),
    q(C, "Purpose as a motivator means?", ["Pay", "Understanding why the work matters", "Titles", "Perks"], 1, "Meaning."),
    q(C, "Mastery as a motivator means?", ["Control", "The desire to get better at something that matters", "Money", "Status"], 1, "Growth."),
    q(C, "Empowerment requires?", ["Nothing", "Context, clear boundaries and trust", "Removing all rules", "More approvals"], 1, "Foundations."),
    q(D, "Tuckman's stages?", ["Plan, do, check, act", "Forming, storming, norming, performing (and adjourning)", "Start, grow, end", "Hire, train, fire"], 1, "Team development."),
    q(D, "During 'storming', teams experience?", ["Harmony", "Conflict as roles and approaches are contested", "High performance", "Disbanding"], 1, "Friction."),
    q(D, "A new team (forming) usually needs?", ["Full delegation", "More structure and direction", "No leader", "Less communication"], 1, "Clarity."),
    q(D, "A performing team usually needs?", ["Micromanagement", "Autonomy and delegation", "More rules", "Constant direction"], 1, "Trust."),
    q(D, "How do you grow future leaders?", ["Keep all decisions", "Give stretch ownership with coaching", "Avoid feedback", "Promote randomly"], 1, "Practice."),
    q(D, "Succession planning ensures?", ["Nothing", "No role becomes a single point of failure", "Faster promotions only", "Fewer people"], 1, "Continuity."),
    q(D, "Letting a senior engineer run design reviews develops?", ["Nothing", "Facilitation and technical leadership skills", "Laziness", "Conflict"], 1, "Growth."),
    q(D, "Adjourning (Tuckman) refers to?", ["Starting", "The team disbanding after completing its work", "Conflict", "High performance"], 1, "Ending."),
    q(D, "Leadership is?", ["Only a title", "Influence that anyone on the team can exercise", "Only managers", "Only executives"], 1, "Behaviour."),
    q(A, "Adapting style to each person is called?", ["Inconsistency", "Situational/adaptive leadership", "Favouritism", "Abdication"], 1, "Flex."),
    q(B, "Delegation helps the delegator by?", ["Nothing", "Freeing time for higher-leverage work", "Removing accountability", "Avoiding work"], 1, "Leverage."),
    q(C, "Hoarding information undermines?", ["Nothing", "Autonomy and good decisions", "Hierarchy", "Speed"], 1, "Share context."),
    q(D, "Recognising leadership behaviours in ICs encourages?", ["Nothing", "More people stepping up", "Conflict", "Attrition"], 1, "Reinforce."),
    q(B, "The five levels of delegation range from?", ["Fire to hire", "'Do as I say' to 'act and no need to report'", "Low to high pay", "One to five people"], 1, "Authority levels."),
    q(C, "Leaders admitting mistakes shows?", ["Weakness", "That it's safe for others to do the same", "Incompetence", "Nothing"], 1, "Modelling."),
    q(A, "Emotional intelligence in leaders includes?", ["IQ", "Self-awareness, self-regulation, empathy and social skills", "Technical skill", "Speed"], 1, "Goleman."),
    q(D, "Rotating responsibilities like running stand-ups builds?", ["Confusion", "Shared ownership and leadership skills", "Conflict", "Nothing"], 1, "Distributed leadership."),
    q(B, "When a delegated task goes wrong, the leader should?", ["Blame publicly", "Support, learn together and adjust delegation level if needed", "Take it back forever", "Ignore"], 1, "Coaching moment."),
  ],
};
