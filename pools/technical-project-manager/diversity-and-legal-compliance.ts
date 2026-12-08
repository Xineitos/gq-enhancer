import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Diversity, Equity and Inclusion";
const B = "Unconscious Bias";
const C = "Employment Law Principles";
const D = "Manager Responsibilities";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "diversity-and-legal-compliance",
  idPrefix: "tpm.dei",
  questions: [
    q(A, "Diversity refers to?", ["Policies", "The mix of people's backgrounds, identities and experiences", "Pay", "Titles"], 1, "Mix."),
    q(A, "Equity means?", ["Identical treatment", "Fair treatment and access, recognising different starting points", "Stock", "Equal pay only"], 1, "Fairness."),
    q(A, "Inclusion means?", ["Hiring quotas", "People feel respected, heard and able to contribute", "Same opinions", "Large teams"], 1, "Experience."),
    q(A, "Why do diverse teams often make better decisions?", ["They don't", "Broader perspectives reduce blind spots and groupthink", "Required by law", "Larger teams"], 1, "Perspectives."),
    q(A, "Which is an inclusive meeting practice?", ["Let the loudest decide", "Rotate facilitation and invite quieter voices", "No agenda", "Last-minute invites"], 1, "Participation."),
    q(A, "Fairly sharing high-visibility work matters because?", ["It doesn't", "Visibility drives promotions; uneven allocation entrenches inequity", "Legal only", "Speed"], 1, "Opportunity."),
    q(A, "Belonging follows from?", ["Pay", "Inclusion", "Titles", "Policies alone"], 1, "Feeling valued."),
    q(A, "Products built by diverse teams tend to?", ["Fail", "Work for a broader range of users", "Cost more", "Be slower"], 1, "Representation."),
    q(A, "Structured criteria for promotions support?", ["Favouritism", "Equity", "Speed only", "Nothing"], 1, "Fairness."),
    q(A, "Employee resource groups (ERGs) provide?", ["Payroll", "Community and support for employees with shared identities or interests", "Legal advice", "Hiring quotas"], 1, "Support."),
    q(B, "Unconscious bias is?", ["Deliberate discrimination", "Automatic mental shortcuts that influence judgement without awareness", "A law", "A policy"], 1, "Implicit."),
    q(B, "Affinity bias means?", ["Favouring different people", "Favouring people similar to ourselves", "No bias", "Recency"], 1, "Like me."),
    q(B, "Confirmation bias means?", ["Changing views easily", "Seeking evidence that supports first impressions", "Random choices", "Recency"], 1, "Selective evidence."),
    q(B, "Halo effect means?", ["Negative bias", "One positive trait colours the overall judgement", "Recency", "Affinity"], 1, "Spillover."),
    q(B, "Attribution bias example?", ["Fair assessment", "Crediting one group's success to luck and another's to skill", "Recency", "Halo"], 1, "Uneven attribution."),
    q(B, "Name bias in CV screening is reduced by?", ["Ignoring CVs", "Blind screening where practical", "Asking for photos", "Using referrals only"], 1, "Remove signals."),
    q(B, "Which counters bias in interviews?", ["Gut feel", "Structured questions, rubrics and diverse panels", "One interviewer", "Unstructured chats"], 1, "Process."),
    q(B, "Why collect outcome data (hiring/promotion rates by group)?", ["Surveillance", "To detect patterns of bias", "Legal only", "No reason"], 1, "Measure."),
    q(B, "Independent feedback before debriefs reduces?", ["Speed", "Anchoring and groupthink", "Quality", "Nothing"], 1, "Independence."),
    q(B, "Can training alone eliminate unconscious bias?", ["Yes", "No — it needs structural process changes too", "Always", "Bias doesn't exist"], 1, "Systems."),
    q(B, "Accent bias may cause?", ["Better hiring", "Unfairly lower ratings for capable candidates", "Nothing", "Faster interviews"], 1, "Bias."),
    q(C, "Anti-discrimination laws prohibit decisions based on?", ["Performance", "Protected characteristics", "Skills", "Experience"], 1, "Protected classes."),
    q(C, "In the US, Title VII covers?", ["Age only", "Race, colour, religion, sex and national origin", "Disability only", "Salary"], 1, "Civil Rights Act."),
    q(C, "The ADA addresses?", ["Age", "Disability", "Pay", "Overtime"], 1, "Americans with Disabilities Act."),
    q(C, "The ADEA protects workers based on?", ["Disability", "Age (40+ in the US)", "Religion", "Pay"], 1, "Age discrimination."),
    q(C, "A reasonable accommodation is?", ["Optional favour", "A change enabling an employee with a disability to do the job, unless undue hardship", "A bonus", "A demotion"], 1, "Legal duty."),
    q(C, "Hostile work environment harassment involves?", ["One mild comment", "Severe or pervasive unwelcome conduct based on a protected characteristic", "Disagreement", "Feedback"], 1, "Harassment."),
    q(C, "Retaliation means?", ["Fair discipline", "Adverse action against someone for raising a complaint or participating in an investigation", "Promotion", "Feedback"], 1, "Illegal."),
    q(C, "Equal pay laws require?", ["Same pay for all", "Equal pay for equal work regardless of sex (and other characteristics in many places)", "Bonuses", "Transparency only"], 1, "Equal Pay Act."),
    q(C, "GDPR is relevant to HR because?", ["It isn't", "It governs processing of employees' personal data in the EU", "It sets salaries", "It covers overtime"], 1, "Privacy."),
    q(C, "Family and medical leave laws (e.g. FMLA) provide?", ["Bonuses", "Job-protected leave for qualifying family or medical reasons", "Equity", "Promotions"], 1, "Leave."),
    q(C, "Religious accommodation might include?", ["Nothing", "Flexible scheduling for religious observance", "Firing", "Demotion"], 1, "Accommodation."),
    q(C, "Employment laws vary by?", ["Nothing", "Country, state and sometimes city", "Team", "Project"], 1, "Jurisdiction."),
    q(C, "Wage and hour laws cover?", ["Promotions", "Minimum wage, overtime and working hours", "Equity", "Hiring"], 1, "Pay rules."),
    q(D, "Which interview question is inappropriate?", ["Describe your experience with SQL", "How old are you?", "Tell me about a difficult project", "Why this role?"], 1, "Age."),
    q(D, "Which interview question should a manager avoid?", ["What tools do you use?", "Are you married?", "How do you prioritise?", "Describe a conflict you resolved"], 1, "Marital status."),
    q(D, "Asking about pregnancy or family plans in interviews is?", ["Fine", "Inappropriate and often illegal", "Required", "Encouraged"], 1, "Protected."),
    q(D, "Managers should document decisions with?", ["Opinions", "Objective, job-related reasons", "Gossip", "Nothing"], 1, "Defensible."),
    q(D, "An employee raises a discrimination complaint. Manager should?", ["Investigate alone", "Escalate to HR promptly and protect against retaliation", "Ignore", "Tell the team"], 1, "Process."),
    q(D, "Inconsistent application of policies creates?", ["Flexibility", "Unfairness and legal risk", "Speed", "Nothing"], 1, "Risk."),
    q(D, "Managers' actions can create liability for?", ["Nobody", "The company", "Only themselves", "Only HR"], 1, "Agency."),
    q(D, "When unsure about a legal HR question, a manager should?", ["Guess", "Consult HR or legal early", "Ask the team", "Ignore it"], 1, "Expertise."),
    q(D, "A team joke targets someone's religion. Manager should?", ["Laugh", "Address it promptly and involve HR if needed", "Ignore", "Join in"], 1, "Act."),
    q(D, "Requests for accommodation should be?", ["Denied", "Taken seriously and handled through the proper process with HR", "Ignored", "Mocked"], 1, "Interactive process."),
    q(D, "Job-related interview questions help ensure?", ["Speed", "Legal compliance and fairness", "Bias", "Nothing"], 1, "Relevance."),
    q(A, "A 'diverse slate' policy means?", ["Hiring quotas", "Ensuring candidate pools include diverse candidates before decisions", "Rejecting majority groups", "Nothing"], 1, "Pipeline."),
    q(B, "Recency bias in performance reviews?", ["Fair", "Over-weighting recent events", "Under-weighting recent events", "Halo"], 1, "Timing."),
    q(C, "Disparate impact means?", ["Intentional discrimination", "A neutral policy that disproportionately harms a protected group", "Fair policy", "Harassment"], 1, "Unintentional effect."),
    q(D, "Protecting employee personal data means?", ["Sharing freely", "Limiting access and using it only for legitimate purposes", "Posting online", "Ignoring it"], 1, "Privacy."),
    q(A, "Inclusive language in documentation and job ads?", ["Unimportant", "Signals respect and widens the talent pool", "Illegal", "Slow"], 1, "Language matters."),
  ],
};
