import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Preboarding and First Days";
const B = "Structured Onboarding Plans";
const C = "Mentoring, Coaching and Learning Paths";
const D = "Individual Development Plans";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "employee-onboarding-and-development",
  idPrefix: "tpm.onboard",
  questions: [
    q(A, "What is preboarding?", ["The first review", "Preparation before day one — equipment, accounts, welcome", "Exit interview", "Probation"], 1, "Before start."),
    q(A, "A new hire's laptop isn't ready on day one. Message it sends?", ["Efficiency", "They weren't expected or valued", "Nothing", "Good culture"], 1, "First impressions."),
    q(A, "Day one should focus on?", ["Paperwork only", "People, mission and context", "Production deploys", "Performance review"], 1, "Belonging."),
    q(A, "Why aim for a small win in the first days?", ["Metrics", "Builds confidence and familiarity with the workflow", "Required", "To test them"], 1, "Momentum."),
    q(A, "An onboarding buddy is usually?", ["The manager", "A peer who answers everyday questions", "HR", "The CEO"], 1, "Safe questions."),
    q(A, "Why should the buddy not be the manager?", ["Managers are busy", "New hires ask 'basic' questions more freely to a peer", "Rules", "No reason"], 1, "Psychological safety."),
    q(A, "A documented, scripted dev environment setup helps?", ["Nothing", "New hires become productive faster with fewer blockers", "Security only", "Testing"], 1, "Speed."),
    q(A, "Poor onboarding is linked to?", ["Better retention", "Early attrition", "Higher pay", "Nothing"], 1, "Leave early."),
    q(A, "Sending a first-week schedule before start helps?", ["Nothing", "Reduce anxiety and set expectations", "Legal", "Payroll"], 1, "Clarity."),
    q(A, "Introducing the new hire to key stakeholders early?", ["Unnecessary", "Builds their network and context", "Distracting", "Risky"], 1, "Relationships."),
    q(B, "A 30-60-90 day plan does what?", ["Sets salary", "Sets learning and contribution expectations for the first three months", "Schedules holidays", "Defines layoffs"], 1, "Milestones."),
    q(B, "Typical first-30-day focus?", ["Leading the team", "Learning systems, team and processes; small tasks", "Owning a product", "Hiring"], 1, "Learn."),
    q(B, "Typical 90-day expectation?", ["Still learning basics", "Working independently and owning an area", "Leaving", "Managing others"], 1, "Independence."),
    q(B, "Which documentation helps onboarding?", ["None", "Architecture overviews, runbooks, glossary", "Salaries", "Old emails"], 1, "Context."),
    q(B, "Shadowing on-call or customer calls helps?", ["Nothing", "Learn real operations and customer context", "Fill time", "Testing"], 1, "Experiential."),
    q(B, "Regular manager check-ins during onboarding?", ["Unnecessary", "Catch blockers and adjust the plan early", "Micromanagement", "Required by law"], 1, "Support."),
    q(B, "Time-to-productivity measures?", ["Salary", "How long until a new hire contributes effectively", "Bugs", "Meetings"], 1, "Onboarding KPI."),
    q(B, "Asking new hires for onboarding feedback?", ["Pointless", "Improves the process for the next person", "Risky", "Required"], 1, "Fresh eyes."),
    q(B, "New hires spot outdated docs. Encourage them to?", ["Ignore", "Fix or flag them as part of onboarding", "Complain", "Leave"], 1, "Contribution."),
    q(B, "Onboarding should end after?", ["Day one", "Weeks to months, until the person is fully integrated", "One hour", "Never start"], 1, "Process."),
    q(C, "Mentoring is?", ["Evaluating performance", "A longer-term relationship sharing advice and perspective", "Assigning tasks", "Hiring"], 1, "Guidance."),
    q(C, "Coaching is?", ["Giving answers", "Helping someone find their own answers through questions", "Firing", "Paying"], 1, "Questioning."),
    q(C, "Sponsorship is?", ["Paying for lunch", "A senior person actively advocating for someone's advancement", "Mentoring", "Coaching"], 1, "Advocacy."),
    q(C, "GROW model stands for?", ["Grow, Run, Own, Win", "Goal, Reality, Options, Will (Way forward)", "Get, Read, Organise, Write", "None"], 1, "Coaching model."),
    q(C, "70-20-10 model says most learning comes from?", ["Formal courses", "On-the-job experience", "Books", "Conferences"], 1, "~70% experience."),
    q(C, "Which is a stretch assignment?", ["Same work as always", "A task slightly beyond current skills with support", "Impossible work", "No work"], 1, "Growth zone."),
    q(C, "Pair programming supports development by?", ["Slowing work", "Real-time knowledge sharing", "Replacing reviews", "Nothing"], 1, "Learning together."),
    q(C, "A learning path combines?", ["One course", "Courses, projects, pairing and mentoring in sequence", "Only reading", "Only exams"], 1, "Structured growth."),
    q(C, "Reverse mentoring is?", ["Firing a mentor", "Junior staff mentoring seniors (e.g. on new tech)", "Coaching", "Sponsorship"], 1, "Two-way."),
    q(C, "Which question is coaching-style?", ["Do it this way.", "What options do you see?", "Why didn't you do it?", "That's wrong."], 1, "Open question."),
    q(C, "A mentor should be?", ["Their manager always", "Someone with relevant experience, often outside the reporting line", "HR", "A random person"], 1, "Perspective."),
    q(D, "What is an IDP?", ["Internal Data Policy", "Individual Development Plan", "Interview Design Process", "Incident Data Plan"], 1, "Growth plan."),
    q(D, "An IDP contains?", ["Salary only", "Career goals, skill gaps, development actions and timelines", "Code", "Projects only"], 1, "Plan contents."),
    q(D, "Who owns the IDP?", ["HR", "The employee, supported by the manager", "The CEO", "Nobody"], 1, "Ownership."),
    q(D, "How often should an IDP be reviewed?", ["Never", "Regularly, not just at annual reviews", "Every 5 years", "Only at hire"], 1, "Living plan."),
    q(D, "A career ladder clarifies?", ["Office location", "Expectations and competencies for each level", "Salaries only", "Holidays"], 1, "Progression."),
    q(D, "IC track vs management track?", ["Same", "IC grows technical influence without managing people; both should be valued", "IC is lower", "Management is the only growth"], 1, "Dual ladder."),
    q(D, "An engineer wants to become a tech lead. A good development action?", ["Nothing", "Lead a small project or design review with coaching", "Wait 5 years", "Change companies"], 1, "Practice."),
    q(D, "Development conversations should focus on?", ["Only weaknesses", "Strengths, goals and gaps", "Salary only", "Blame"], 1, "Balanced."),
    q(D, "A competency framework is used for?", ["Payroll", "Assessing skills consistently and planning growth", "Hiring only", "Firing"], 1, "Shared language."),
    q(D, "Investing in development typically improves?", ["Nothing", "Engagement and retention", "Costs only", "Turnover"], 1, "People stay."),
    q(D, "A manager ignores an engineer's growth goals. Likely outcome?", ["Loyalty", "Disengagement and eventual departure", "Promotion", "Nothing"], 1, "Retention risk."),
    q(A, "Accounts and access provisioned before day one reduce?", ["Security", "Idle time and frustration", "Pay", "Meetings"], 1, "Readiness."),
    q(B, "Onboarding checklists help?", ["Nothing", "Ensure nothing is missed and consistency across hires", "Slow down", "Replace people"], 1, "Consistency."),
    q(C, "Learning budgets and conference time signal?", ["Waste", "Investment in people's growth", "Distrust", "Nothing"], 1, "Culture."),
    q(D, "SMART goals in an IDP make development?", ["Vague", "Specific and measurable", "Optional", "Secret"], 1, "Trackable."),
    q(B, "Remote onboarding needs extra?", ["Nothing", "Deliberate social connection and clear communication channels", "Less structure", "No buddy"], 1, "Intentional."),
    q(C, "Knowledge sharing sessions (brown bags, demos) help?", ["Nothing", "Spread expertise across the team", "Waste time", "Replace documentation"], 1, "Learning culture."),
    q(A, "The manager's role in a new hire's first week?", ["Absent", "Present, setting context and expectations", "Only HR's job", "Evaluating"], 1, "Engaged."),
    q(D, "Promotion readiness is best shown by?", ["Tenure only", "Consistently operating at the next level's expectations", "Asking loudly", "Overtime"], 1, "Evidence."),
  ],
};
