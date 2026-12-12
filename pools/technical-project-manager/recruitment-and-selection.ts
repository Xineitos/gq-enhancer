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
    q(A, "Where should defining a role start?", ["Copying the last job ad for the role", "The problem the hire solves and expected outcomes", "The salary budget available for the role", "The interview questions to ask candidates"], 1, "Outcomes first."),
    q(A, "A job description should separate?", ["Nothing — list everything together", "Must-have from nice-to-have skills", "Salary from job title", "Team names from role names"], 1, "Clarity."),
    q(A, "Long lists of 'requirements' tend to?", ["Attract more qualified and experienced candidates", "Deter qualified candidates, especially under-represented ones", "Improve the overall quality of the shortlist produced", "Have no real effect on who chooses to apply"], 1, "Barrier."),
    q(A, "A hiring scorecard defines?", ["Salaries and pay bands for each level", "The competencies to assess and what good looks like", "Which interview rooms and slots to use", "Holiday entitlement and benefits for the role"], 1, "Criteria."),
    q(A, "When should the scorecard be agreed?", ["After the interviews are done", "Before interviewing starts", "Never — it evolves as you go", "After the offer is accepted"], 1, "Upfront."),
    q(A, "Including team context and level in the job ad helps?", ["Nothing in particular", "Candidates can self-assess their fit", "It's only for legal reasons", "It only helps search rankings"], 1, "Transparency."),
    q(A, "Inclusive job ad language means?", ["Using industry jargon to sound expert", "Avoiding gendered or exclusionary terms", "Writing longer, more detailed ads", "Using only bullet points, no prose"], 1, "Wider pool."),
    q(A, "Why define first-year outcomes for a role?", ["It's bureaucracy required by HR for every role", "Clarifies what success looks like and what to assess", "It's a legal requirement in most countries", "It's needed so payroll can set up the role"], 1, "Focus."),
    q(A, "A vague job description usually leads to?", ["Better candidates", "Many mismatched applicants", "Fewer applicants of all kinds", "Nothing"], 1, "Noise."),
    q(A, "Posting salary ranges is?", ["Always illegal, in every country and state", "Increasingly required by law; improves transparency", "Pointless, since candidates tend to ignore it", "Discouraged everywhere by employment regulators"], 1, "Pay transparency."),
    q(B, "Common sourcing channels?", ["Job boards, and only the major job boards", "Referrals, boards, outreach, communities, internal mobility", "Recruitment agencies, and only agencies, for every role", "LinkedIn, and nothing else, for technical roles"], 1, "Mix."),
    q(B, "Relying only on referrals risks?", ["Nothing at all — referrals are the best source", "A homogeneous team (people refer people like them)", "Too much diversity making the team hard to manage", "A much higher cost per hire than job boards"], 1, "Network bias."),
    q(B, "Screening should be?", ["Based on gut feel", "Consistent against must-have criteria", "Random to stay fair", "Based on the candidate's name"], 1, "Fairness."),
    q(B, "A phone screen typically confirms?", ["Deep technical skill in the stack", "Interest, logistics and basic fit", "The final offer details", "Salary negotiation, and only that"], 1, "Initial check."),
    q(B, "Internal mobility benefits?", ["None", "Retention and faster ramp-up", "Higher cost", "Less diversity always"], 1, "Grow from within."),
    q(B, "Blind CV screening aims to?", ["Hide the candidate's actual skills from reviewers", "Reduce bias from names, photos or schools", "Speed up the screening process for recruiters", "Avoid hiring anyone who looks overqualified"], 1, "Bias reduction."),
    q(B, "Diverse sourcing channels help?", ["Nothing in particular", "Widen and diversify the candidate pool", "Lower the quality of candidates", "Only slow down hiring"], 1, "Reach."),
    q(C, "What makes an interview 'structured'?", ["Formal clothes and a formal interview room", "Same core questions for all, scored against a rubric", "A long interview lasting several hours in total", "A large panel of many interviewers in the room"], 1, "Consistency."),
    q(C, "Structured interviews compared to unstructured are?", ["Less predictive of performance", "More predictive and fairer", "About the same as unstructured", "Illegal in most places"], 1, "Research-backed."),
    q(C, "Behavioural questions start like?", ["What would you do if…", "Tell me about a time when…", "Do you like…", "How old…"], 1, "Past behaviour."),
    q(C, "STAR stands for?", ["Start, Try, Act, Repeat", "Situation, Task, Action, Result", "Skills, Talents, Abilities, Results", "None"], 1, "Answer structure."),
    q(C, "Why assign each interviewer specific competencies?", ["It keeps each interview shorter", "Avoids overlap and gaps in assessment", "It's required by the HR policy", "It's a legal requirement for hiring"], 1, "Coverage."),
    q(C, "Good technical assessments?", ["Trick puzzles answered under time pressure", "Reflect real work: design, pairing, code review", "Brain teasers about estimating quantities", "Trivia about obscure language details"], 1, "Job-relevant."),
    q(C, "A take-home assignment should be?", ["Unlimited in length, to be thorough", "Reasonably scoped and respectful of time", "Unpaid production work for the team", "Kept secret until the interview"], 1, "Fair."),
    q(C, "Situational questions ask?", ["About what they did in the past", "How they'd handle a hypothetical scenario", "Personal questions about their life", "What salary they expect"], 1, "Hypothetical."),
    q(C, "A rubric helps interviewers?", ["Nothing", "Score answers consistently", "Ask personal questions", "Skip notes"], 1, "Calibration."),
    q(C, "System design interviews assess?", ["Typing speed and accuracy on a whiteboard", "Designing scalable systems and reasoning about trade-offs", "Personality, confidence and likeability in the room", "Memorised facts about frameworks and their versions"], 1, "Architecture."),
    q(C, "Which interview question is illegal or inappropriate in many places?", ["Describe a project you led", "Are you planning to have children?", "How do you handle conflict?", "What's your experience with Java?"], 1, "Protected characteristic."),
    q(D, "'Culture add' vs 'culture fit'?", ["They mean the same thing in practice for hiring teams", "'Add' values new perspectives fitting team values; 'fit' can mean 'like us'", "Culture fit is always the better approach for engineering teams", "Neither of them matters when hiring experienced engineers"], 1, "Bias risk."),
    q(D, "Why submit written feedback before the debrief?", ["It's bureaucracy required by the recruiting team", "Avoid groupthink and anchoring on others' views", "It's a legal requirement for most hiring decisions", "It makes the debrief meeting finish faster"], 1, "Independent judgement."),
    q(D, "Decisions should be based on?", ["Gut feel after the interviews", "Evidence against the scorecard", "Who talked the most", "Likeability, and nothing else"], 1, "Criteria."),
    q(D, "Reference checks help?", ["Nothing beyond extra paperwork for HR", "Verify past performance and behaviours", "Negotiate the candidate's salary down", "Replace the need for further interviews"], 1, "Validation."),
    q(D, "A slow hiring process causes?", ["Better candidates applying for the role", "Losing strong candidates to faster offers", "Nothing in particular for most roles", "Lower salary expectations from candidates"], 1, "Speed matters."),
    q(D, "Candidate experience matters because?", ["It doesn't matter once they're rejected", "Rejected candidates share it and may reapply or refer", "It's a legal requirement for all employers", "It affects payroll for the hiring team"], 1, "Reputation."),
    q(D, "Affinity bias in hiring means?", ["Hiring a more diverse range of people", "Favouring candidates like the interviewer", "Hiring strictly on demonstrated skills", "Hiring at random from the shortlist"], 1, "Like me."),
    q(D, "A diverse interview panel helps?", ["Nothing in particular for the outcome", "Cut individual bias; show an inclusive team", "Only slow the hiring process down", "Meet a legal requirement, and nothing else"], 1, "Balance."),
    q(D, "Rejecting someone for 'not a culture fit' without specifics risks?", ["Nothing", "Masking bias", "Better hires", "Faster hiring"], 1, "Vague."),
    q(D, "Who makes the final hiring decision?", ["Anyone on the interview panel who's senior", "The hiring manager, against agreed criteria", "The candidate, by accepting or declining", "The recruiter, alone, after the debrief"], 1, "Accountability."),
    q(D, "Giving timely updates to candidates?", ["Unnecessary once interviews end", "Shows respect; keeps strong candidates engaged", "Risky, as it may create expectations", "Illegal in some countries"], 1, "Communication."),
    q(D, "The cost of a bad hire includes?", ["Nothing beyond the salary that's paid", "Lost productivity, morale and re-hiring costs", "Only the salary paid to them while employed", "Only the recruiting fees paid to the agency"], 1, "Expensive."),
    q(C, "Pair programming interviews show?", ["Typing speed when under time pressure", "Collaboration and problem-solving in realistic conditions", "Memory of language syntax and standard libraries", "Personality and confidence, and nothing else"], 1, "Realism."),
    q(C, "Asking every candidate different questions makes comparison?", ["Easier, as it's tailored", "Harder and less fair", "Irrelevant to the outcome", "Required by law"], 1, "Inconsistent."),
    q(B, "Recruiters and hiring managers should align on?", ["Nothing in particular beyond the job title", "Role requirements, process and timelines", "Salaries for the role, and nothing else", "The office location for the role, only"], 1, "Partnership."),
    q(A, "Job descriptions should focus on?", ["Years of experience only", "Responsibilities and outcomes", "Degrees only", "Age"], 1, "What matters."),
    q(D, "Halo effect in interviews means?", ["A general bias towards negative answers", "One impressive trait colours the whole evaluation", "No bias at all, as long as it's structured", "Over-weighting the candidate's most recent answer"], 1, "Bias."),
    q(C, "Interview notes should record?", ["Opinions about appearance", "Evidence from answers tied to competencies", "Personal details about the candidate", "Nothing — notes aren't needed"], 1, "Evidence."),
    q(B, "Employer branding helps recruitment by?", ["Nothing in particular for most roles", "Making the company attractive to candidates", "Lowering candidates' pay expectations", "Reducing the number of interviews needed"], 1, "Attraction."),
    q(D, "An offer should be?", ["Delayed to keep options open", "Prompt, clear and competitive", "Verbal only, until accepted", "Vague, to leave room to negotiate"], 1, "Close well."),
    q(A, "Hiring for potential vs only current skills?", ["Never hire for potential over skills", "Potential can be valuable, with learning support", "Only ever hire for potential, not skills", "It's irrelevant to good hiring decisions"], 1, "Growth."),
    q(C, "Brain teasers ('how many golf balls fit in a bus?') are?", ["Highly predictive of job performance", "Poor predictors of job performance", "Required by good hiring practice", "Legally required in interviews"], 1, "Research."),
  ],
};
