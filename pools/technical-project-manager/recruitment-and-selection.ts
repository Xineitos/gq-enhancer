import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Defining the Role";
const B = "Sourcing and Screening";
const C = "Structured and Technical Interviews";
const D = "Assessing Fit and Deciding";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "recruitment-and-selection",
  idPrefix: "tpm.hire",
  questions: [
    q(A, "Where should defining a role start?", ["Copying an old job ad", "The problem the hire will solve and expected outcomes", "Salary", "Interview questions"], 1, "Outcomes first."),
    q(A, "A job description should separate?", ["Nothing", "Must-have from nice-to-have skills", "Salary and title", "Team names"], 1, "Clarity."),
    q(A, "Long lists of 'requirements' tend to?", ["Attract more", "Discourage qualified candidates, especially from under-represented groups", "Improve quality", "Nothing"], 1, "Barrier."),
    q(A, "A hiring scorecard defines?", ["Salaries", "The competencies to assess and what good looks like", "Interview rooms", "Holidays"], 1, "Criteria."),
    q(A, "When should the scorecard be agreed?", ["After interviews", "Before interviewing starts", "Never", "After the offer"], 1, "Upfront."),
    q(A, "Including team context and level in the job ad helps?", ["Nothing", "Candidates self-assess fit", "Legal only", "SEO only"], 1, "Transparency."),
    q(A, "Inclusive job ad language means?", ["Jargon", "Avoiding gendered or exclusionary terms", "Longer ads", "Only bullet points"], 1, "Wider pool."),
    q(A, "Why define first-year outcomes for a role?", ["Bureaucracy", "Clarifies what success looks like and what to assess", "Legal", "Payroll"], 1, "Focus."),
    q(A, "A vague job description usually leads to?", ["Better candidates", "Many mismatched applicants", "Fewer applicants of all kinds", "Nothing"], 1, "Noise."),
    q(A, "Posting salary ranges is?", ["Always illegal", "Increasingly required by law and improves transparency", "Pointless", "Discouraged everywhere"], 1, "Pay transparency."),
    q(B, "Common sourcing channels?", ["Only job boards", "Referrals, job boards, outreach, communities and internal mobility", "Only agencies", "Only LinkedIn"], 1, "Mix."),
    q(B, "Relying only on referrals risks?", ["Nothing", "A homogeneous team (people refer people like themselves)", "Too much diversity", "Higher cost"], 1, "Network bias."),
    q(B, "Screening should be?", ["Gut feel", "Consistent against must-have criteria", "Random", "Based on names"], 1, "Fairness."),
    q(B, "A phone screen typically confirms?", ["Deep technical skill", "Interest, logistics and basic fit", "Final offer", "Salary negotiation only"], 1, "Initial check."),
    q(B, "Internal mobility benefits?", ["None", "Retention and faster ramp-up", "Higher cost", "Less diversity always"], 1, "Grow from within."),
    q(B, "Blind CV screening aims to?", ["Hide skills", "Reduce bias from names, photos or schools", "Speed up", "Avoid hiring"], 1, "Bias reduction."),
    q(B, "Diverse sourcing channels help?", ["Nothing", "Widen and diversify the candidate pool", "Lower quality", "Slow hiring only"], 1, "Reach."),
    q(C, "What makes an interview 'structured'?", ["Formal clothes", "Same core questions for every candidate, scored against a rubric", "Long duration", "Many interviewers"], 1, "Consistency."),
    q(C, "Structured interviews compared to unstructured are?", ["Less predictive", "More predictive and fairer", "The same", "Illegal"], 1, "Research-backed."),
    q(C, "Behavioural questions start like?", ["What would you do if…", "Tell me about a time when…", "Do you like…", "How old…"], 1, "Past behaviour."),
    q(C, "STAR stands for?", ["Start, Try, Act, Repeat", "Situation, Task, Action, Result", "Skills, Talents, Abilities, Results", "None"], 1, "Answer structure."),
    q(C, "Why assign each interviewer specific competencies?", ["Shorter", "Avoids overlap and gaps in assessment", "Required", "Legal"], 1, "Coverage."),
    q(C, "Good technical assessments?", ["Trick puzzles", "Reflect real work: design, pairing, code review", "Brain teasers", "Trivia"], 1, "Job-relevant."),
    q(C, "A take-home assignment should be?", ["Unlimited length", "Reasonably scoped and respectful of candidates' time", "Unpaid production work", "Secret"], 1, "Fair."),
    q(C, "Situational questions ask?", ["About the past", "How a candidate would handle a hypothetical scenario", "Personal questions", "Salary"], 1, "Hypothetical."),
    q(C, "A rubric helps interviewers?", ["Nothing", "Score answers consistently", "Ask personal questions", "Skip notes"], 1, "Calibration."),
    q(C, "System design interviews assess?", ["Typing speed", "Ability to design scalable systems and reason about trade-offs", "Personality", "Memory"], 1, "Architecture."),
    q(C, "Which interview question is illegal or inappropriate in many places?", ["Describe a project you led", "Are you planning to have children?", "How do you handle conflict?", "What's your experience with Java?"], 1, "Protected characteristic."),
    q(D, "'Culture add' vs 'culture fit'?", ["Same", "Culture add values new perspectives aligned with team values; 'fit' can mean 'like us'", "Fit is better", "Neither matters"], 1, "Bias risk."),
    q(D, "Why submit written feedback before the debrief?", ["Bureaucracy", "Avoid groupthink and anchoring on others' opinions", "Required by law", "Faster"], 1, "Independent judgement."),
    q(D, "Decisions should be based on?", ["Gut feel", "Evidence against the scorecard", "Who talked most", "Likeability alone"], 1, "Criteria."),
    q(D, "Reference checks help?", ["Nothing", "Verify past performance and behaviours", "Negotiate salary", "Replace interviews"], 1, "Validation."),
    q(D, "A slow hiring process causes?", ["Better candidates", "Losing strong candidates to faster offers", "Nothing", "Lower salaries"], 1, "Speed matters."),
    q(D, "Candidate experience matters because?", ["It doesn't", "Rejected candidates share their experience and may reapply or refer", "Legal", "Payroll"], 1, "Reputation."),
    q(D, "Affinity bias in hiring means?", ["Hiring diverse", "Favouring candidates similar to the interviewer", "Hiring by skill", "Random hiring"], 1, "Like me."),
    q(D, "A diverse interview panel helps?", ["Nothing", "Reduce individual bias and show candidates an inclusive team", "Slow hiring only", "Legal only"], 1, "Balance."),
    q(D, "Rejecting someone for 'not a culture fit' without specifics risks?", ["Nothing", "Masking bias", "Better hires", "Faster hiring"], 1, "Vague."),
    q(D, "Who makes the final hiring decision?", ["Anyone", "The hiring manager (often with a panel), against agreed criteria", "The candidate", "The recruiter alone"], 1, "Accountability."),
    q(D, "Giving timely updates to candidates?", ["Unnecessary", "Shows respect and keeps strong candidates engaged", "Risky", "Illegal"], 1, "Communication."),
    q(D, "The cost of a bad hire includes?", ["Nothing", "Lost productivity, team morale and re-hiring costs", "Only salary", "Only recruiting fees"], 1, "Expensive."),
    q(C, "Pair programming interviews show?", ["Typing", "Collaboration and problem-solving in realistic conditions", "Memory", "Personality only"], 1, "Realism."),
    q(C, "Asking every candidate different questions makes comparison?", ["Easier", "Harder and less fair", "Irrelevant", "Legal"], 1, "Inconsistent."),
    q(B, "Recruiters and hiring managers should align on?", ["Nothing", "Role requirements, process and timelines", "Salaries only", "Office location"], 1, "Partnership."),
    q(A, "Job descriptions should focus on?", ["Years of experience only", "Responsibilities and outcomes", "Degrees only", "Age"], 1, "What matters."),
    q(D, "Halo effect in interviews means?", ["Bias towards bad", "One impressive trait colours the whole evaluation", "No bias", "Recency"], 1, "Bias."),
    q(C, "Interview notes should record?", ["Opinions about appearance", "Evidence from answers relevant to competencies", "Personal details", "Nothing"], 1, "Evidence."),
    q(B, "Employer branding helps recruitment by?", ["Nothing", "Making the company attractive to candidates", "Lowering pay", "Reducing interviews"], 1, "Attraction."),
    q(D, "An offer should be?", ["Delayed", "Prompt, clear and competitive", "Verbal only", "Vague"], 1, "Close well."),
    q(A, "Hiring for potential vs only current skills?", ["Never potential", "Potential can be valuable when paired with learning support", "Only potential", "Irrelevant"], 1, "Growth."),
    q(C, "Brain teasers ('how many golf balls fit in a bus?') are?", ["Highly predictive", "Poor predictors of job performance", "Required", "Legal requirements"], 1, "Research."),
  ],
};
