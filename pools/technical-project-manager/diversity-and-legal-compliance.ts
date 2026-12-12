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
    q(A, "Diversity refers to?", ["The company's formal policies on hiring", "The mix of people's backgrounds, identities, experiences", "The range of pay bands across the company", "The variety of job titles in the organisation"], 1, "Mix."),
    q(A, "Equity means?", ["Identical treatment for every person, whatever their situation", "Fair treatment and access, given different starting points", "Stock options shared equally across every employee", "Equal pay for everyone in the company, and nothing else"], 1, "Fairness."),
    q(A, "Inclusion means?", ["Hiring to fixed quotas for each group", "People feel respected, heard and able to contribute", "Everyone holding the same opinions on work", "Building larger teams with more people"], 1, "Experience."),
    q(A, "Why do diverse teams often make better decisions?", ["They don't — they tend to decide more slowly", "Broader perspectives cut blind spots and groupthink", "The law requires diverse decision panels", "Because diverse teams are usually larger"], 1, "Perspectives."),
    q(A, "Which is an inclusive meeting practice?", ["Let the loudest person make the call", "Rotate facilitation; invite quieter voices", "Skip the agenda to keep things informal", "Send invites at the last minute"], 1, "Participation."),
    q(A, "Fairly sharing high-visibility work matters because?", ["It doesn't really affect anyone's career progression", "Visibility drives promotion; uneven sharing entrenches inequity", "It's only a legal requirement for larger organisations", "It mainly makes the work get done faster overall"], 1, "Opportunity."),
    q(A, "Belonging follows from?", ["Pay", "Inclusion", "Titles", "Policies alone"], 1, "Feeling valued."),
    q(A, "Products built by diverse teams tend to?", ["Fail more often than others", "Work for a broader range of users", "Cost a lot more to build", "Take much longer to ship"], 1, "Representation."),
    q(A, "Structured criteria for promotions support?", ["Favouritism", "Equity", "Speed only", "Nothing"], 1, "Fairness."),
    q(A, "Employee resource groups (ERGs) provide?", ["Payroll and benefits services for their members", "Community and support for staff with shared identities", "Legal advice on employment disputes and grievances", "Hiring quotas and targets for each represented group"], 1, "Support."),
    q(B, "Unconscious bias is?", ["Deliberate, conscious discrimination by individuals", "Automatic mental shortcuts shaping judgement unnoticed", "A law that governs how hiring decisions are made", "A company policy on fair recruitment and promotion"], 1, "Implicit."),
    q(B, "Affinity bias means?", ["Favouring people who differ from us", "Favouring people similar to ourselves", "Having no bias in either direction", "Favouring the most recent information"], 1, "Like me."),
    q(B, "Confirmation bias means?", ["Changing your views very easily", "Seeking evidence for first impressions", "Making random choices under pressure", "Favouring the most recent events"], 1, "Selective evidence."),
    q(B, "Halo effect means?", ["A negative bias from one flaw", "One positive trait colours the whole judgement", "Over-weighting the most recent events", "Favouring people similar to ourselves"], 1, "Spillover."),
    q(B, "Attribution bias example?", ["A fair, balanced assessment of both", "Crediting one group's success to luck, another's to skill", "Over-weighting each group's most recent result", "One strong trait colouring the whole judgement"], 1, "Uneven attribution."),
    q(B, "Name bias in CV screening is reduced by?", ["Ignoring the CVs altogether", "Blind screening where practical", "Asking for a photo with each CV", "Using employee referrals only"], 1, "Remove signals."),
    q(B, "Which counters bias in interviews?", ["Going with gut feel after a chat", "Structured questions, rubrics and diverse panels", "A single interviewer for consistency", "Unstructured conversations to build rapport"], 1, "Process."),
    q(B, "Why collect outcome data (hiring/promotion rates by group)?", ["To monitor individual employees", "To detect patterns of bias", "It's only a legal requirement", "There's no real reason"], 1, "Measure."),
    q(B, "Independent feedback before debriefs reduces?", ["The speed of hiring decisions", "Anchoring and groupthink", "The quality of candidates", "Nothing in particular"], 1, "Independence."),
    q(B, "Can training alone eliminate unconscious bias?", ["Yes — good training is enough", "No — process changes are needed too", "Always, if it's mandatory", "Bias doesn't really exist"], 1, "Systems."),
    q(B, "Accent bias may cause?", ["Better, more accurate hiring", "Unfairly low ratings for capable people", "Nothing noticeable in practice", "Faster interview decisions"], 1, "Bias."),
    q(C, "Anti-discrimination laws prohibit decisions based on?", ["Individual performance", "Protected characteristics", "Relevant skills", "Years of experience"], 1, "Protected classes."),
    q(C, "In the US, Title VII covers?", ["Age discrimination for workers over 40 only", "Race, colour, religion, sex, national origin", "Disability discrimination in hiring only", "Salary levels, bands and overtime rules"], 1, "Civil Rights Act."),
    q(C, "The ADA addresses?", ["Age", "Disability", "Pay", "Overtime"], 1, "Americans with Disabilities Act."),
    q(C, "The ADEA protects workers based on?", ["Disability status", "Age (40+ in the US)", "Religious belief", "Pay level"], 1, "Age discrimination."),
    q(C, "A reasonable accommodation is?", ["An optional favour granted to particularly valued staff", "A change letting a disabled employee do the job, barring undue hardship", "A one-off bonus to cover the employee's extra costs", "A move to a lower-graded role with fewer demands"], 1, "Legal duty."),
    q(C, "Hostile work environment harassment involves?", ["A single mild comment made once in passing", "Severe or pervasive unwelcome conduct tied to a protected trait", "A disagreement with colleagues about how to do the work", "Critical but fair feedback about someone's performance"], 1, "Harassment."),
    q(C, "Retaliation means?", ["Fair, documented discipline for poor performance after a review", "Adverse action against someone for complaining or helping an investigation", "Promoting someone shortly after they've raised a concern", "Giving honest, critical feedback after someone complains"], 1, "Illegal."),
    q(C, "Equal pay laws require?", ["Exactly the same pay for every employee in the company", "Equal pay for equal work regardless of sex (and more)", "Annual bonuses paid to every employee at the same rate", "Publishing every salary openly, and nothing beyond that"], 1, "Equal Pay Act."),
    q(C, "GDPR is relevant to HR because?", ["It isn't relevant to HR teams at all", "It governs processing of EU employees' personal data", "It sets the minimum salaries across the EU", "It covers overtime and working-hours rules in the EU"], 1, "Privacy."),
    q(C, "Family and medical leave laws (e.g. FMLA) provide?", ["Annual bonuses for staff with families", "Job-protected leave for family or medical reasons", "Equity grants for staff on leave", "Promotions after returning from leave"], 1, "Leave."),
    q(C, "Religious accommodation might include?", ["Nothing — religion is private", "Flexible scheduling for observance", "Dismissal if it affects the rota", "A move to a lower-graded role"], 1, "Accommodation."),
    q(C, "Employment laws vary by?", ["Nothing — employment law is the same globally", "Country, state and sometimes city", "Team, within the same company", "Project, within the same team"], 1, "Jurisdiction."),
    q(C, "Wage and hour laws cover?", ["Promotion criteria and timing", "Minimum wage, overtime, working hours", "Equity grants and vesting", "Hiring and interview rules"], 1, "Pay rules."),
    q(D, "Which interview question is inappropriate?", ["Describe your experience with SQL", "How old are you?", "Tell me about a difficult project", "Why this role?"], 1, "Age."),
    q(D, "Which interview question should a manager avoid?", ["What tools do you use?", "Are you married?", "How do you prioritise?", "Describe a conflict you resolved"], 1, "Marital status."),
    q(D, "Asking about pregnancy or family plans in interviews is?", ["Fine, if asked politely", "Inappropriate and often illegal", "Required for planning", "Encouraged by HR"], 1, "Protected."),
    q(D, "Managers should document decisions with?", ["Personal opinions of the person", "Objective, job-related reasons", "Office gossip about them", "Nothing written down"], 1, "Defensible."),
    q(D, "An employee raises a discrimination complaint. Manager should?", ["Investigate it alone before telling anyone", "Go to HR promptly; guard against retaliation", "Ignore it unless it happens again", "Tell the team so everyone is aware"], 1, "Process."),
    q(D, "Inconsistent application of policies creates?", ["Useful flexibility for managers", "Unfairness and legal risk", "Faster decision-making", "Nothing in particular"], 1, "Risk."),
    q(D, "Managers' actions can create liability for?", ["Nobody", "The company", "Only themselves", "Only HR"], 1, "Agency."),
    q(D, "When unsure about a legal HR question, a manager should?", ["Make an educated guess", "Consult HR or legal early", "Ask the team for views", "Ignore it for now"], 1, "Expertise."),
    q(D, "A team joke targets someone's religion. Manager should?", ["Laugh it off as harmless team banter", "Address it promptly; involve HR if needed", "Ignore it to avoid making a fuss", "Join in so you don't seem distant"], 1, "Act."),
    q(D, "Requests for accommodation should be?", ["Denied if they're inconvenient for the team", "Taken seriously, via the proper HR process", "Ignored until the employee escalates them", "Treated lightly as an informal favour"], 1, "Interactive process."),
    q(D, "Job-related interview questions help ensure?", ["Faster interview loops", "Legal compliance and fairness", "More room for bias", "Nothing in particular"], 1, "Relevance."),
    q(A, "A 'diverse slate' policy means?", ["Hiring to a fixed quota per group", "Diverse candidate pools before any decision", "Rejecting candidates from majority groups", "Nothing beyond a policy statement"], 1, "Pipeline."),
    q(B, "Recency bias in performance reviews?", ["Fair", "Over-weighting recent events", "Under-weighting recent events", "Halo"], 1, "Timing."),
    q(C, "Disparate impact means?", ["Intentional, deliberate discrimination by a manager", "A neutral policy that disproportionately harms a protected group", "A fair policy applied in exactly the same way to everyone", "Ongoing harassment aimed at members of a protected group"], 1, "Unintentional effect."),
    q(D, "Protecting employee personal data means?", ["Sharing it freely across teams that ask for it", "Limiting access; using it only for legitimate purposes", "Posting it on the intranet for transparency", "Keeping it, but ignoring it once collected"], 1, "Privacy."),
    q(A, "Inclusive language in documentation and job ads?", ["Unimportant for most technical roles", "Signals respect and widens the talent pool", "Illegal in some regions and countries", "Slows down hiring for each role"], 1, "Language matters."),
  ],
};
