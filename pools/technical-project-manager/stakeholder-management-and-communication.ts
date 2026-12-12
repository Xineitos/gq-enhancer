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
    q(A, "A stakeholder is?", ["Only the project sponsor who funds it", "Anyone who affects or is affected by it", "Only the customers who'll use it", "Only the team who builds it"], 1, "Broad."),
    q(A, "When should stakeholders be identified?", ["At launch, when the product goes live", "Early, and revisited throughout", "Never — they'll identify themselves", "After problems start to appear"], 1, "Early."),
    q(A, "A stakeholder register records?", ["The code and repositories each stakeholder owns", "Name, role, interest, influence, attitude, comms needs", "Salaries, grades and managers of each stakeholder", "Bugs and defects raised by each stakeholder so far"], 1, "Register."),
    q(A, "High power, high interest stakeholders should be?", ["Monitored", "Managed closely", "Kept informed only", "Ignored"], 1, "Key players."),
    q(A, "High power, low interest stakeholders should be?", ["Managed closely", "Kept satisfied", "Ignored", "Kept informed in detail"], 1, "Satisfy."),
    q(A, "Low power, high interest stakeholders should be?", ["Ignored", "Kept informed", "Managed closely", "Kept satisfied"], 1, "Inform."),
    q(A, "Low power, low interest stakeholders should be?", ["Managed closely", "Monitored", "Kept satisfied", "Escalated"], 1, "Minimal effort."),
    q(A, "Legal blocks a launch they never heard about. Root cause?", ["Legal is slow and risk-averse", "A stakeholder wasn't identified", "There was too much testing late on", "The code had too many defects"], 1, "Missed stakeholder."),
    q(A, "Engagement levels range from?", ["Low pay to high pay across the stakeholder group", "Unaware, resistant, neutral, supportive, leading", "Junior staff all the way up to senior executives", "Red, amber and green status on the dashboard"], 1, "Engagement matrix."),
    q(A, "Which are often-forgotten stakeholders?", ["The project sponsor and the steering group", "Security, legal, support, operations", "The delivery team and their managers", "The project manager and the PMO"], 1, "Hidden stakeholders."),
    q(A, "Stakeholder attitudes can change, so the register should be?", ["Kept static once it's written", "Reviewed and updated regularly", "Deleted after kickoff", "Kept secret from the team"], 1, "Living."),
    q(B, "Executives typically want?", ["Raw logs and detailed test results from each run", "Outcomes, risks, decisions — bottom line first", "Detailed code-level explanations of each change", "Every task on the board with its current status"], 1, "BLUF."),
    q(B, "BLUF means?", ["Big List of Unfinished Features", "Bottom Line Up Front", "Budget Line Under Forecast", "None"], 1, "Lead with the point."),
    q(B, "Engineers typically want?", ["Only the business outcomes", "Technical detail and context", "Marketing messages", "Nothing at all"], 1, "Detail."),
    q(B, "A communication plan defines?", ["The team's coding standards and review rules", "Who gets what, in what format, how often, from whom", "The budget allocated to each of the workstreams", "Salaries and overtime rates for the project team"], 1, "Plan."),
    q(B, "RAG status stands for?", ["Run, Act, Go", "Red, Amber, Green", "Risk, Action, Goal", "None"], 1, "Status colours."),
    q(B, "'Watermelon status' means?", ["The project is healthy throughout every phase", "Green outside, red inside — hiding problems", "A seasonal dip in progress around holidays", "An amber status that's honest about risks"], 1, "False green."),
    q(B, "Why is watermelon reporting harmful?", ["It isn't harmful if it's brief", "Trust collapses when hidden problems surface", "It's a legal problem for the company", "It slows down the reporting cycle"], 1, "Credibility."),
    q(B, "Jargon-heavy updates to executives cause?", ["Confidence", "Confusion and doubt", "Faster decisions", "Nothing"], 1, "Tailor."),
    q(B, "Which format suits showing working software to stakeholders?", ["Long email", "A demo", "Spreadsheet", "Gantt chart"], 1, "Show, don't tell."),
    q(B, "Push vs pull communication?", ["They're the same thing with different names", "Push sends to people; pull lets them look it up", "Pull means holding more meetings with people", "Push means updating a wiki page for people"], 1, "Methods."),
    q(B, "Interactive communication (meetings, calls) is best for?", ["Quick FYI updates to a wide group", "Complex or sensitive topics needing discussion", "Archiving decisions for the long term", "Keeping logs of every change"], 1, "Dialogue."),
    q(B, "Number of communication channels formula?", ["n²", "n(n − 1) / 2", "2n", "n + 1"], 1, "Channels."),
    q(B, "A team of 10 has how many communication channels?", ["10", "45", "100", "20"], 1, "10×9/2."),
    q(C, "When should bad news be communicated?", ["As late as possible, once it's certain", "Early, with context and options", "Never, if it can be fixed quietly", "Only if someone asks directly"], 1, "No surprises."),
    q(C, "Why set expectations in writing?", ["It's bureaucracy for the PMO", "Shared understanding and a reference", "It's only needed for legal reasons", "There's no real reason to"], 1, "Clarity."),
    q(C, "Under-promise and over-deliver vs the reverse?", ["They're the same in effect", "Under-promising is safer for trust", "Over-promising is better for morale", "Neither of them matters"], 1, "Credibility."),
    q(C, "After meetings, a TPM should?", ["Nothing — meeting notes are optional extras", "Send a summary of decisions and actions", "Delete the meeting notes after a week", "Wait to see who follows up on their own"], 1, "Confirm."),
    q(C, "A structured escalation includes?", ["Complaints about the other team", "Issue, impact, options, recommendation, deadline", "Who is to blame for the problem", "Only a short description of the issue"], 1, "Actionable."),
    q(C, "Stakeholders expect a date you know is unrealistic. Best action?", ["Stay silent and hope it works out", "Reset expectations early, with data and options", "Promise the date anyway to keep them happy", "Avoid them until the date has passed"], 1, "Honesty."),
    q(C, "Expectations should cover?", ["Only the delivery dates for each milestone", "Scope, timeline, done criteria, known risks", "Only the budget available for the work", "Nothing formal, to keep things flexible"], 1, "Full picture."),
    q(C, "Surprises are worse than bad news because?", ["They aren't — both are equally bad", "They remove time to react and damage trust", "They create legal problems for the firm", "They cost more money to fix later"], 1, "Trust."),
    q(C, "Confirming understanding can be done by?", ["Assuming everyone understood if nobody asked", "Ask them to summarise back, or confirm in writing", "Staying silent unless somebody raises an objection", "Guessing from their body language during the meeting"], 1, "Verify."),
    q(D, "Influence without authority comes from?", ["Your formal job title and grade", "Trust, credibility and reciprocity", "Threats and sustained pressure", "Control of the project budget"], 1, "Earned."),
    q(D, "When should you invest in stakeholder relationships?", ["Only when you need something", "Before you need them", "Never", "At project end"], 1, "Proactive."),
    q(D, "Pre-wiring means?", ["Electrical work done in the office before a meeting", "Meeting key stakeholders one by one before a big meeting", "Writing code before the design has been agreed", "Skipping meetings that seem unnecessary to attend"], 1, "No surprises."),
    q(D, "Turning a resister into an ally often involves?", ["Ignoring them until they come round", "Involving them and addressing their concerns", "Escalating to their manager straight away", "Excluding them from future decisions"], 1, "Engagement."),
    q(D, "Understanding stakeholders' goals helps?", ["Nothing in particular for the project", "Frame proposals in terms they care about", "Avoid them when possible to save time", "Delay their requests until later phases"], 1, "Empathy."),
    q(D, "Regular 1:1s with key stakeholders help?", ["They mostly waste time", "Build trust; surface concerns early", "They replace status reports", "Nothing in particular"], 1, "Relationship."),
    q(D, "Reciprocity means?", ["Getting revenge on people who blocked you", "Helping others so they'll help you", "Signing formal contracts with each team", "Escalating every issue to their managers"], 1, "Give and take."),
    q(D, "Credibility is built by?", ["Promising a lot to everyone who asks", "Doing what you say; knowing your facts", "Holding a senior title in the organisation", "Being the loudest voice in every meeting"], 1, "Reliability."),
    q(D, "A skeptical director becomes a supporter after?", ["Being ignored for a while", "Early involvement and being heard", "Being escalated to the CEO", "Being excluded from meetings"], 1, "Engagement."),
    q(D, "Active listening with stakeholders means?", ["Waiting for your turn to talk in the meeting", "Seeking to understand their view and concerns", "Interrupting to keep the conversation moving", "Agreeing with everything they say to keep peace"], 1, "Understand."),
    q(A, "Salience model considers?", ["Only their formal power", "Power, legitimacy and urgency", "Only their level of interest", "Their budget, and nothing else"], 1, "Stakeholder classification."),
    q(B, "Status report essentials?", ["Absolutely everything that happened that week", "Progress, risks/issues, next steps, decisions needed", "Only the items that are currently green", "The code changes merged in the last week"], 1, "Concise."),
    q(C, "Changing scope without telling stakeholders leads to?", ["Happier, more relaxed stakeholders", "Mismatched expectations and conflict", "Faster delivery of the project", "Nothing in particular"], 1, "Communicate changes."),
    q(D, "Building a coalition of supporters helps?", ["Nothing in particular", "Drive decisions and change through", "Create conflict with others", "Delay the decisions"], 1, "Momentum."),
    q(B, "Communication frequency should depend on?", ["Habit and routine from previous projects", "Stakeholder needs and project phase/risk", "A random schedule picked at kickoff", "The PM's mood and workload that week"], 1, "Tailored cadence."),
    q(A, "The sponsor's main role?", ["Writing code for the critical features", "Champion it, fund it, resolve escalations", "Testing the final product before launch", "Designing the user interface for customers"], 1, "Sponsor."),
    q(C, "Managing expectations is a?", ["A one-time task at kickoff", "An ongoing activity across the project", "A legal duty, and nothing more", "An optional extra if time allows"], 1, "Ongoing."),
  ],
};
