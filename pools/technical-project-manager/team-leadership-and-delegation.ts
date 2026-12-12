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
    q(A, "Situational Leadership matches style to?", ["The leader's own mood and energy on the day", "The person's competence and commitment for a task", "The size of the company and its departments", "The budget available for the team that year"], 1, "Hersey–Blanchard."),
    q(A, "For someone new to a task with low competence, use?", ["Delegating", "Directing", "Supporting", "Ignoring"], 1, "Clear instructions."),
    q(A, "For someone highly competent and committed, use?", ["Directing", "Delegating", "Coaching", "Micromanaging"], 1, "Hand over."),
    q(A, "Coaching style (Situational Leadership) combines?", ["Low direction, low support", "High direction and high support", "No direction", "Only support"], 1, "Some competence."),
    q(A, "Supporting style suits someone who?", ["Has no relevant skills yet", "Is capable but lacks confidence", "Has just joined the team", "Is about to leave the team"], 1, "Encourage."),
    q(A, "Servant leadership focuses on?", ["Command and control from the top", "Serving the team's needs; removing blockers", "Building the leader's personal power", "Reinforcing the formal hierarchy"], 1, "Team first."),
    q(A, "Transformational leadership?", ["Uses rewards and penalties only", "Inspires through vision and purpose", "Avoids change wherever possible", "Micromanages the detail of the work"], 1, "Inspiration."),
    q(A, "Transactional leadership relies on?", ["A shared, inspiring vision", "Rewards, penalties and structure", "High autonomy for each person", "Coaching and mentoring"], 1, "Exchange."),
    q(A, "Is one leadership style always best?", ["Yes — pick one and stay consistent", "No — adapt to the person and situation", "Only servant leadership works", "Only directive leadership works"], 1, "Situational."),
    q(A, "In a production outage, which style is often appropriate?", ["Laissez-faire", "Directive, with clear command", "Consensus on everything", "Delegating everything"], 1, "Crisis."),
    q(A, "Laissez-faire leadership risk?", ["Too much control over the team", "Lack of direction and accountability", "Micromanagement of the work", "Overwork from too many demands"], 1, "Hands-off."),
    q(B, "Effective delegation means delegating?", ["Only individual tasks, step by step", "Outcomes, with context, constraints and authority", "Only the boring work the leader dislikes", "Nothing — doing it yourself is faster"], 1, "Outcome-focused."),
    q(B, "What should you explain when delegating?", ["Nothing — capable people will work it out", "Goal, why, constraints, deadline, authority level", "Only the deadline for when the work is due", "Only the task itself, step by step"], 1, "Context."),
    q(B, "Can you delegate accountability?", ["Yes — fully, along with the work itself", "You delegate authority but stay accountable", "Never delegate anything important at all", "Only when delegating to peers, not juniors"], 1, "Accountability stays."),
    q(B, "'Decide and inform me' is an example of?", ["No delegation at all", "A defined authority level", "Micromanagement of the task", "Abdication of responsibility"], 1, "Decision rights."),
    q(B, "Common delegation mistake?", ["Setting clear goals upfront", "Taking it back at the first problem", "Agreeing regular check-ins", "Matching it to people's skills"], 1, "Undermines."),
    q(B, "Delegating only unpleasant tasks causes?", ["Faster growth for the team", "Resentment and disengagement", "Higher motivation overall", "Nothing noticeable"], 1, "Unfair."),
    q(B, "Micromanagement after delegating signals?", ["Trust in the person", "Low trust, and less ownership", "Supportive leadership", "Clarity of expectations"], 1, "Undermines."),
    q(B, "Match delegated tasks to?", ["Whoever happens to be free", "Skills and development goals", "Seniority, and nothing else", "Your closest colleagues"], 1, "Fit and growth."),
    q(B, "Agreed check-in points help?", ["Micromanage the person's work", "Give support without hovering", "Delay the work while waiting", "Nothing in particular"], 1, "Balance."),
    q(B, "A TPM who reviews every decision becomes?", ["Efficient", "A bottleneck", "A great leader", "Unnecessary"], 1, "Scale through others."),
    q(B, "Abdication differs from delegation because?", ["They're the same thing, with different names", "Abdication hands off with no support or follow-up", "Abdication is the better approach for senior staff", "Abdication is illegal under employment law"], 1, "No support."),
    q(C, "Daniel Pink's three motivators?", ["Money, status, power", "Autonomy, mastery and purpose", "Fear, reward, control", "Salary, bonus, equity"], 1, "Drive."),
    q(C, "Psychological safety means?", ["There's never any conflict within the team", "People feel safe to speak up and admit mistakes", "Everyone has guaranteed job security for life", "Nobody ever gives critical feedback to others"], 1, "Edmondson."),
    q(C, "Google's Project Aristotle found the top predictor of team effectiveness was?", ["Seniority", "Psychological safety", "Salary", "Office space"], 1, "Research."),
    q(C, "How do leaders build psychological safety?", ["Punish mistakes visibly so they don't happen again", "Invite input; respond well to bad news; admit mistakes", "Avoid giving any critical feedback to the team", "Keep difficult information away from the team"], 1, "Behaviours."),
    q(C, "Giving teams clear goals but freedom in how to reach them?", ["Chaos", "Empowerment", "Micromanagement", "Abdication"], 1, "Autonomy."),
    q(C, "A team member reports a mistake they made. Best response?", ["Blame them so it isn't repeated", "Thank them, fix it together, learn from it", "Ignore it to avoid embarrassing them", "Punish them as a warning to others"], 1, "Blameless."),
    q(C, "Blameless postmortems encourage?", ["Hiding errors to protect people", "Honest learning from incidents", "Punishment for those at fault", "Silence about what went wrong"], 1, "Learning culture."),
    q(C, "Purpose as a motivator means?", ["Higher pay for doing the work", "Understanding why the work matters", "Better job titles and promotions", "Office perks and team events"], 1, "Meaning."),
    q(C, "Mastery as a motivator means?", ["Control over other people's work", "Wanting to get better at something that matters", "Earning more money as skills grow", "Gaining status within the organisation"], 1, "Growth."),
    q(C, "Empowerment requires?", ["Nothing extra from the leader", "Context, clear boundaries and trust", "Removing all the rules", "Adding more approvals"], 1, "Foundations."),
    q(D, "Tuckman's stages?", ["Plan, do, check and act, then repeat", "Forming, storming, norming, performing (adjourning)", "Starting, growing, maturing and then ending", "Hiring, training, promoting and then firing"], 1, "Team development."),
    q(D, "During 'storming', teams experience?", ["Harmony and quick agreement on everything", "Conflict as roles and approaches are contested", "Peak performance and smooth collaboration", "The team disbanding after the work is done"], 1, "Friction."),
    q(D, "A new team (forming) usually needs?", ["Full delegation from day one", "More structure and direction", "No leader at all", "Less communication"], 1, "Clarity."),
    q(D, "A performing team usually needs?", ["Micromanagement", "Autonomy and delegation", "More rules", "Constant direction"], 1, "Trust."),
    q(D, "How do you grow future leaders?", ["Keep every important decision yourself", "Give stretch ownership, with coaching", "Avoid giving any feedback, to build confidence", "Promote people at random to test them"], 1, "Practice."),
    q(D, "Succession planning ensures?", ["Nothing in particular for the team", "No role becomes a single point of failure", "Faster promotions for everyone, and nothing else", "Fewer people needed on each team"], 1, "Continuity."),
    q(D, "Letting a senior engineer run design reviews develops?", ["Nothing in particular for their career", "Facilitation and technical leadership skills", "Laziness in the rest of the engineering team", "Conflict with the existing architect"], 1, "Growth."),
    q(D, "Adjourning (Tuckman) refers to?", ["Starting up a new team for a project", "The team disbanding once the work is done", "A period of conflict about roles", "Peak performance after norming"], 1, "Ending."),
    q(D, "Leadership is?", ["Only a job title given by the company", "Influence anyone on the team can exercise", "Something only people managers do", "Something only executives do"], 1, "Behaviour."),
    q(A, "Adapting style to each person is called?", ["Inconsistency in how people are treated", "Situational/adaptive leadership", "Favouritism towards some people", "Abdication of the leadership role"], 1, "Flex."),
    q(B, "Delegation helps the delegator by?", ["Nothing in particular", "Freeing time for higher-leverage work", "Removing their accountability", "Avoiding work altogether"], 1, "Leverage."),
    q(C, "Hoarding information undermines?", ["Nothing in particular", "Autonomy and good decisions", "The formal hierarchy", "Delivery speed"], 1, "Share context."),
    q(D, "Recognising leadership behaviours in ICs encourages?", ["Nothing in particular", "More people stepping up", "Conflict with managers", "Higher attrition"], 1, "Reinforce."),
    q(B, "The five levels of delegation range from?", ["Firing someone, up to hiring someone", "'Do as I say' to 'act, no need to report'", "The lowest pay band to the highest", "One person, up to five people"], 1, "Authority levels."),
    q(C, "Leaders admitting mistakes shows?", ["Weakness as a leader of the team", "It's safe for others to do the same", "Incompetence in the leadership role", "Nothing in particular to the team"], 1, "Modelling."),
    q(A, "Emotional intelligence in leaders includes?", ["IQ and analytical problem-solving ability", "Self-awareness, self-regulation, empathy, social skills", "Technical skill in the team's domain and stack", "Speed of decision-making under pressure"], 1, "Goleman."),
    q(D, "Rotating responsibilities like running stand-ups builds?", ["Confusion about who owns which role", "Shared ownership and leadership skills", "Conflict about who runs the meetings", "Nothing in particular for the team"], 1, "Distributed leadership."),
    q(B, "When a delegated task goes wrong, the leader should?", ["Blame the person publicly so others learn", "Support, learn together, adjust delegation", "Take the task back for good and do it yourself", "Ignore it and move on to the next task"], 1, "Coaching moment."),
  ],
};
