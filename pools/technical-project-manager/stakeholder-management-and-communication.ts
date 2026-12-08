import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Identifying and Analysing Stakeholders";
const B = "Tailoring Communication";
const C = "Managing Expectations";
const D = "Building Influential Relationships";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "stakeholder-management-and-communication",
  idPrefix: "tpm.stake",
  questions: [
    q(A, "A stakeholder is?", ["Only the sponsor", "Anyone who affects or is affected by the project", "Only customers", "Only the team"], 1, "Broad."),
    q(A, "When should stakeholders be identified?", ["At launch", "Early, and revisited throughout", "Never", "After problems"], 1, "Early."),
    q(A, "A stakeholder register records?", ["Code", "Name, role, interest, influence, attitude and communication needs", "Salaries", "Bugs"], 1, "Register."),
    q(A, "High power, high interest stakeholders should be?", ["Monitored", "Managed closely", "Kept informed only", "Ignored"], 1, "Key players."),
    q(A, "High power, low interest stakeholders should be?", ["Managed closely", "Kept satisfied", "Ignored", "Kept informed in detail"], 1, "Satisfy."),
    q(A, "Low power, high interest stakeholders should be?", ["Ignored", "Kept informed", "Managed closely", "Kept satisfied"], 1, "Inform."),
    q(A, "Low power, low interest stakeholders should be?", ["Managed closely", "Monitored", "Kept satisfied", "Escalated"], 1, "Minimal effort."),
    q(A, "Legal blocks a launch they never heard about. Root cause?", ["Legal is slow", "Stakeholder not identified", "Too much testing", "Bad code"], 1, "Missed stakeholder."),
    q(A, "Engagement levels range from?", ["Low to high pay", "Unaware and resistant to neutral, supportive and leading", "Junior to senior", "Red to green"], 1, "Engagement matrix."),
    q(A, "Which are often-forgotten stakeholders?", ["The sponsor", "Security, legal, support and operations", "The team", "The PM"], 1, "Hidden stakeholders."),
    q(A, "Stakeholder attitudes can change, so the register should be?", ["Static", "Reviewed and updated regularly", "Deleted", "Secret"], 1, "Living."),
    q(B, "Executives typically want?", ["Raw logs", "Outcomes, risks, decisions needed — bottom line first", "Code details", "Every task"], 1, "BLUF."),
    q(B, "BLUF means?", ["Big List of Unfinished Features", "Bottom Line Up Front", "Budget Line Under Forecast", "None"], 1, "Lead with the point."),
    q(B, "Engineers typically want?", ["Only outcomes", "Technical detail and context", "Marketing", "Nothing"], 1, "Detail."),
    q(B, "A communication plan defines?", ["Code style", "Who gets what information, in what format, how often and from whom", "Budgets", "Salaries"], 1, "Plan."),
    q(B, "RAG status stands for?", ["Run, Act, Go", "Red, Amber, Green", "Risk, Action, Goal", "None"], 1, "Status colours."),
    q(B, "'Watermelon status' means?", ["Healthy", "Green on the outside, red inside — hiding problems", "Seasonal", "Amber"], 1, "False green."),
    q(B, "Why is watermelon reporting harmful?", ["It isn't", "Trust collapses when hidden problems surface suddenly", "Legal", "Slow"], 1, "Credibility."),
    q(B, "Jargon-heavy updates to executives cause?", ["Confidence", "Confusion and doubt", "Faster decisions", "Nothing"], 1, "Tailor."),
    q(B, "Which format suits showing working software to stakeholders?", ["Long email", "A demo", "Spreadsheet", "Gantt chart"], 1, "Show, don't tell."),
    q(B, "Push vs pull communication?", ["Same", "Push sends to people (email); pull lets them access when needed (wiki, dashboard)", "Pull is meetings", "Push is a wiki"], 1, "Methods."),
    q(B, "Interactive communication (meetings, calls) is best for?", ["FYI updates", "Complex or sensitive topics needing discussion", "Archives", "Logs"], 1, "Dialogue."),
    q(B, "Number of communication channels formula?", ["n²", "n(n − 1) / 2", "2n", "n + 1"], 1, "Channels."),
    q(B, "A team of 10 has how many communication channels?", ["10", "45", "100", "20"], 1, "10×9/2."),
    q(C, "When should bad news be communicated?", ["As late as possible", "Early, with context and options", "Never", "Only if asked"], 1, "No surprises."),
    q(C, "Why set expectations in writing?", ["Bureaucracy", "Creates shared understanding and a reference", "Legal only", "No reason"], 1, "Clarity."),
    q(C, "Under-promise and over-deliver vs the reverse?", ["Same", "Under-promising is safer for trust", "Over-promising is better", "Neither matters"], 1, "Credibility."),
    q(C, "After meetings, a TPM should?", ["Nothing", "Send a summary of decisions and action items", "Delete notes", "Wait"], 1, "Confirm."),
    q(C, "A structured escalation includes?", ["Complaints", "Issue, impact, options, recommendation and decision deadline", "Blame", "Only the issue"], 1, "Actionable."),
    q(C, "Stakeholders expect a date you know is unrealistic. Best action?", ["Stay silent", "Reset expectations early with data and options", "Promise anyway", "Avoid them"], 1, "Honesty."),
    q(C, "Expectations should cover?", ["Only dates", "Scope, timeline, definition of done and known risks", "Only budget", "Nothing"], 1, "Full picture."),
    q(C, "Surprises are worse than bad news because?", ["They aren't", "They remove time to react and damage trust", "Legal", "Cost"], 1, "Trust."),
    q(C, "Confirming understanding can be done by?", ["Assuming", "Asking stakeholders to summarise back or confirming in writing", "Silence", "Guessing"], 1, "Verify."),
    q(D, "Influence without authority comes from?", ["Title", "Trust, credibility and reciprocity", "Threats", "Budget"], 1, "Earned."),
    q(D, "When should you invest in stakeholder relationships?", ["Only when you need something", "Before you need them", "Never", "At project end"], 1, "Proactive."),
    q(D, "Pre-wiring means?", ["Electrical work", "Talking to key stakeholders individually before a big meeting", "Writing code", "Skipping meetings"], 1, "No surprises."),
    q(D, "Turning a resister into an ally often involves?", ["Ignoring them", "Involving them and addressing their concerns", "Escalating", "Excluding them"], 1, "Engagement."),
    q(D, "Understanding stakeholders' goals helps?", ["Nothing", "Frame proposals in terms they care about", "Avoid them", "Delay"], 1, "Empathy."),
    q(D, "Regular 1:1s with key stakeholders help?", ["Waste time", "Build trust and surface concerns early", "Replace status reports", "Nothing"], 1, "Relationship."),
    q(D, "Reciprocity means?", ["Revenge", "Helping others so they're inclined to help you", "Contracts", "Escalation"], 1, "Give and take."),
    q(D, "Credibility is built by?", ["Promising a lot", "Doing what you say and knowing your facts", "Titles", "Being loud"], 1, "Reliability."),
    q(D, "A skeptical director becomes a supporter after?", ["Being ignored", "Early involvement and listening to concerns", "Escalation", "Exclusion"], 1, "Engagement."),
    q(D, "Active listening with stakeholders means?", ["Waiting to talk", "Seeking to understand their perspective and concerns", "Interrupting", "Agreeing always"], 1, "Understand."),
    q(A, "Salience model considers?", ["Only power", "Power, legitimacy and urgency", "Only interest", "Budget"], 1, "Stakeholder classification."),
    q(B, "Status report essentials?", ["Everything", "Progress, risks/issues, next steps and decisions needed", "Only green items", "Code"], 1, "Concise."),
    q(C, "Changing scope without telling stakeholders leads to?", ["Happiness", "Mismatched expectations and conflict", "Faster delivery", "Nothing"], 1, "Communicate changes."),
    q(D, "Building a coalition of supporters helps?", ["Nothing", "Drive decisions and change through", "Create conflict", "Delay"], 1, "Momentum."),
    q(B, "Communication frequency should depend on?", ["Habit", "Stakeholder needs and project phase/risk", "Random", "Mood"], 1, "Tailored cadence."),
    q(A, "The sponsor's main role?", ["Code", "Champion the project, provide funding and resolve escalations", "Test", "Design UI"], 1, "Sponsor."),
    q(C, "Managing expectations is a?", ["One-time task", "Continuous activity throughout the project", "Legal duty only", "Optional"], 1, "Ongoing."),
  ],
};
