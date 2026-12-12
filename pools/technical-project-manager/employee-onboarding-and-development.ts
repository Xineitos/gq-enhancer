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
    q(A, "What is preboarding?", ["The first performance review after joining", "Preparation before day one — kit, accounts, welcome", "The exit interview with people who are leaving", "The probation period immediately after hire"], 1, "Before start."),
    q(A, "A new hire's laptop isn't ready on day one. Message it sends?", ["That the team is efficient and lean", "That they weren't expected or valued", "Nothing — it's common on day one", "That the culture is relaxed and flexible"], 1, "First impressions."),
    q(A, "Day one should focus on?", ["Paperwork, and nothing else", "People, mission and context", "A production deploy on day one", "An early performance review"], 1, "Belonging."),
    q(A, "Why aim for a small win in the first days?", ["To hit an onboarding metric", "It builds confidence with the workflow", "HR requires it in week one", "To test whether they're capable"], 1, "Momentum."),
    q(A, "An onboarding buddy is usually?", ["Their direct line manager in the team", "A peer who answers day-to-day questions", "Someone from the HR or people team", "A director from another department"], 1, "Safe questions."),
    q(A, "Why should the buddy not be the manager?", ["Managers are too busy to help new hires", "New hires ask 'basic' things more freely of a peer", "Company rules forbid managers from buddying", "There's no real reason for the separation"], 1, "Psychological safety."),
    q(A, "A documented, scripted dev environment setup helps?", ["Nothing significant for new starters", "New hires get productive faster, with fewer blockers", "It only helps the security team's audits", "It only helps the testers run their suites"], 1, "Speed."),
    q(A, "Poor onboarding is linked to?", ["Better retention", "Early attrition", "Higher pay", "Nothing"], 1, "Leave early."),
    q(A, "Sending a first-week schedule before start helps?", ["Nothing in particular for the new hire", "It reduces anxiety and sets expectations", "It's a legal requirement before day one", "It's needed so payroll can be set up"], 1, "Clarity."),
    q(A, "Introducing the new hire to key stakeholders early?", ["It's unnecessary at first", "It builds their network and context", "It distracts them from learning", "It's risky for confidentiality"], 1, "Relationships."),
    q(B, "A 30-60-90 day plan does what?", ["It sets their starting salary and their grade", "Sets learning and contribution goals for 90 days", "It schedules their holidays for the first year", "It decides who'd go first if layoffs happen"], 1, "Milestones."),
    q(B, "Typical first-30-day focus?", ["Leading the team from their first week", "Learning systems, team, processes; small tasks", "Owning a whole product area end to end", "Interviewing and hiring new engineers"], 1, "Learn."),
    q(B, "Typical 90-day expectation?", ["Still learning the very basics of the stack", "Working independently and owning an area", "Preparing to move to a different team", "Managing a small group of other engineers"], 1, "Independence."),
    q(B, "Which documentation helps onboarding?", ["No documentation — they learn by asking", "Architecture overviews, runbooks, glossary", "Salary bands and levels for the team", "Old email threads about past decisions"], 1, "Context."),
    q(B, "Shadowing on-call or customer calls helps?", ["Nothing useful at their stage", "Learning real operations and customer context", "Filling time during the first weeks", "Testing how they react under pressure"], 1, "Experiential."),
    q(B, "Regular manager check-ins during onboarding?", ["Unnecessary once they've started", "Catch blockers and adjust the plan early", "A form of micromanagement to avoid", "A legal requirement for new hires"], 1, "Support."),
    q(B, "Time-to-productivity measures?", ["Their starting salary and grade", "How long until a new hire contributes effectively", "How many bugs they fix in their first month", "How many meetings they attend each week"], 1, "Onboarding KPI."),
    q(B, "Asking new hires for onboarding feedback?", ["Pointless, as they're too new to judge", "Improves the process for the next person", "Risky for the manager's reputation", "Required by employment law"], 1, "Fresh eyes."),
    q(B, "New hires spot outdated docs. Encourage them to?", ["Ignore them — they're new", "Fix or flag them during onboarding", "Complain to their manager", "Leave them for someone else"], 1, "Contribution."),
    q(B, "Onboarding should end after?", ["At the end of their first day", "Weeks to months, until fully integrated", "After the first hour of orientation", "Never — onboarding isn't needed"], 1, "Process."),
    q(C, "Mentoring is?", ["Evaluating someone's performance", "A longer-term relationship sharing advice", "Assigning tasks to someone", "Hiring someone new"], 1, "Guidance."),
    q(C, "Coaching is?", ["Giving people the right answers directly", "Helping someone find answers via questions", "Managing someone out of the team gently", "Deciding someone's pay and their grade"], 1, "Questioning."),
    q(C, "Sponsorship is?", ["Paying for the team's lunches", "A senior person actively advocating for someone's advancement", "Another name for mentoring someone more junior", "Another name for coaching someone through a problem"], 1, "Advocacy."),
    q(C, "GROW model stands for?", ["Grow, Run, Own, Win", "Goal, Reality, Options, Will (Way forward)", "Get, Read, Organise, Write it down", "Gather, Review, Observe, Wrap-up"], 1, "Coaching model."),
    q(C, "70-20-10 model says most learning comes from?", ["Formal courses", "On-the-job experience", "Books", "Conferences"], 1, "~70% experience."),
    q(C, "Which is a stretch assignment?", ["The same work as always, done faster", "Slightly beyond current skills, with support", "Deliberately impossible work, to test them", "No work at all, so they can study"], 1, "Growth zone."),
    q(C, "Pair programming supports development by?", ["Slowing the work down", "Real-time knowledge sharing", "Replacing code reviews entirely", "Nothing in particular"], 1, "Learning together."),
    q(C, "A learning path combines?", ["One online course, taken once at the start", "Courses, projects, pairing and mentoring", "Reading recommended books, and nothing else", "Passing certification exams, and nothing else"], 1, "Structured growth."),
    q(C, "Reverse mentoring is?", ["Firing a mentor who isn't helping enough", "Juniors mentoring seniors (e.g. new tech)", "Another name for coaching someone senior", "Another name for sponsoring someone junior"], 1, "Two-way."),
    q(C, "Which question is coaching-style?", ["Do it this way.", "What options do you see?", "Why didn't you do it?", "That's wrong."], 1, "Open question."),
    q(C, "A mentor should be?", ["Always their direct line manager", "Experienced, often outside their reporting line", "Someone from the HR or people team", "A colleague picked at random each quarter"], 1, "Perspective."),
    q(D, "What is an IDP?", ["Internal Data Policy", "Individual Development Plan", "Interview Design Process", "Incident Data Plan"], 1, "Growth plan."),
    q(D, "An IDP contains?", ["Salary details and bonus targets, only", "Goals, skill gaps, actions and timelines", "The code they've written this year", "The projects they're currently assigned"], 1, "Plan contents."),
    q(D, "Who owns the IDP?", ["HR, on the employee's behalf", "The employee, supported by the manager", "The CEO, for all staff in the company", "Nobody in particular once it's written"], 1, "Ownership."),
    q(D, "How often should an IDP be reviewed?", ["Never, once it's been written", "Regularly, not just at annual reviews", "Every five years or so", "Only when they're first hired"], 1, "Living plan."),
    q(D, "A career ladder clarifies?", ["Office location for each level", "Expectations and competencies for each level", "Salaries, and nothing else", "Holiday entitlement for each level"], 1, "Progression."),
    q(D, "IC track vs management track?", ["They're the same track with different titles", "IC grows technical influence without managing people; both are valued", "The IC track is a lower path than the management track", "Management is the only real way to grow and get promoted"], 1, "Dual ladder."),
    q(D, "An engineer wants to become a tech lead. A good development action?", ["Nothing for now — wait and see", "Lead a small project or design review, with coaching", "Wait five years to gain enough experience", "Change companies to get the tech lead title"], 1, "Practice."),
    q(D, "Development conversations should focus on?", ["Only their weaknesses", "Strengths, goals and gaps", "Salary, and nothing else", "Who's to blame for issues"], 1, "Balanced."),
    q(D, "A competency framework is used for?", ["Running the payroll for each team", "Assessing skills consistently; planning growth", "Making hiring decisions, and nothing else", "Making firing decisions, and nothing else"], 1, "Shared language."),
    q(D, "Investing in development typically improves?", ["Nothing measurable", "Engagement and retention", "Costs, and nothing else", "Staff turnover"], 1, "People stay."),
    q(D, "A manager ignores an engineer's growth goals. Likely outcome?", ["Greater loyalty to the team", "Disengagement and eventual departure", "A quick promotion to keep them", "Nothing in particular"], 1, "Retention risk."),
    q(A, "Accounts and access provisioned before day one reduce?", ["Security of the systems", "Idle time and frustration", "Their pay", "Their meetings"], 1, "Readiness."),
    q(B, "Onboarding checklists help?", ["Nothing useful in practice", "Nothing is missed; every hire gets the same", "They slow down the onboarding process", "They replace the need for a buddy"], 1, "Consistency."),
    q(C, "Learning budgets and conference time signal?", ["Wasted budget", "Investment in people's growth", "Distrust of the team", "Nothing in particular"], 1, "Culture."),
    q(D, "SMART goals in an IDP make development?", ["Vague and open-ended", "Specific and measurable", "Optional for the employee", "Secret from the manager"], 1, "Trackable."),
    q(B, "Remote onboarding needs extra?", ["Nothing extra — it's the same as office", "Deliberate social connection; clear channels", "Less structure, to give them freedom", "No buddy, to save everyone's time"], 1, "Intentional."),
    q(C, "Knowledge sharing sessions (brown bags, demos) help?", ["Nothing useful", "Spread expertise across the team", "Waste the team's time", "Replace written documentation"], 1, "Learning culture."),
    q(A, "The manager's role in a new hire's first week?", ["Absent, so HR can run the week", "Present, setting context and expectations", "It's purely HR's job, not the manager's", "Evaluating their performance from day one"], 1, "Engaged."),
    q(D, "Promotion readiness is best shown by?", ["Tenure in the current role, and nothing else", "Consistently working at the next level", "Asking loudly and often for the promotion", "Working lots of overtime every week"], 1, "Evidence."),
  ],
};
