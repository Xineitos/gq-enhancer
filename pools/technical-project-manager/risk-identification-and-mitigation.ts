import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Identifying Risks";
const B = "Assessing Risks";
const C = "Response Strategies";
const D = "Monitoring and Communicating";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "risk-identification-and-mitigation",
  idPrefix: "tpm.risk",
  questions: [
    q(A, "What is a pre-mortem?", ["A review held after the project ends", "Imagining failure upfront and asking why", "A review of the project's budget", "A review of the code changes"], 1, "Prospective hindsight."),
    q(A, "Good risk statement format?", ["Bad things may happen", "Cause → event → effect", "One word", "A deadline"], 1, "Structured."),
    q(A, "Which is a well-written risk?", ["Risk: the vendor might be a problem", "Because the vendor API is in beta, it may change before launch, causing rework", "Risk: possible issues with the vendor's API at some point during the project", "Risk: there might be risky stuff happening with the vendor later on"], 1, "Cause-event-effect."),
    q(A, "Risk identification techniques include?", ["Guessing, based on gut feel, and nothing else", "Brainstorming, checklists, assumption analysis, SWOT, interviews", "Writing code early to see which risks appear in testing", "Deploying to production early to see what breaks there"], 1, "Techniques."),
    q(A, "Assumption analysis helps by?", ["Nothing in particular for the project", "Turning shaky assumptions into identified risks", "Removing risks from the register once checked", "Writing code against each of the assumptions"], 1, "Assumptions → risks."),
    q(A, "Who should help identify risks?", ["The TPM, alone", "The team and stakeholders", "Executives, and only them", "Vendors, and only them"], 1, "Many perspectives."),
    q(A, "Lessons-learned from past projects help?", ["Nothing in particular", "Spot recurring risks early", "Increase the project's scope", "Delay the start of work"], 1, "History."),
    q(A, "Risk categories include?", ["Red, amber and green, ranked by severity", "Technical, organisational, external, PM", "Technical risks only, nothing beyond that", "Budget and cost risks only, nothing else"], 1, "RBS."),
    q(A, "A key engineer might leave. Category?", ["Technical risk to the build", "Organisational / resource risk", "External risk from the market", "Legal risk to the company"], 1, "People risk."),
    q(A, "A new regulation may take effect mid-project. Category?", ["Technical", "External", "Resource", "Quality"], 1, "Outside forces."),
    q(A, "When should risk identification happen?", ["Only at kickoff", "Throughout the project", "Only at the end", "Never"], 1, "Continuous."),
    q(A, "Dependencies on other teams are a common source of?", ["Opportunities only", "Risk", "Budget", "Nothing"], 1, "External reliance."),
    q(B, "Qualitative risk score?", ["Cost + time", "Likelihood × impact", "Impact − likelihood", "Number of people"], 1, "Rating."),
    q(B, "What does a probability-impact matrix show?", ["Budgets for each workstream", "Risks plotted by likelihood and impact", "Salaries across the whole team", "The project schedule and milestones"], 1, "Heat map."),
    q(B, "Expected Monetary Value formula?", ["Impact − probability", "Probability × impact", "Impact / probability", "Probability + impact"], 1, "EMV."),
    q(B, "20% chance of a $100k loss. EMV?", ["$100k", "$20k", "$80k", "$5k"], 1, "0.2 × 100k."),
    q(B, "50% chance of a $40k delay cost. EMV?", ["$40k", "$20k", "$10k", "$80k"], 1, "0.5 × 40k."),
    q(B, "Monte Carlo simulation is used for?", ["Writing automated test code", "Modelling the range of schedule/cost outcomes", "Hiring the right people for the team", "Testing the software before release"], 1, "Quantitative."),
    q(B, "Qualitative vs quantitative risk analysis?", ["They're the same thing with two names", "Qualitative ranks on scales; quantitative uses numbers/probabilities", "Quantitative is easier and quicker to run on every project", "Qualitative uses money; quantitative uses simple scales"], 1, "Difference."),
    q(B, "Low-score risks should be?", ["Deleted", "Kept on a watch list", "Escalated", "Ignored forever"], 1, "Monitor."),
    q(B, "EMV helps size?", ["The size of the team", "The contingency reserve", "The size of the office", "The scope of the project"], 1, "Budget reserve."),
    q(B, "Risk appetite means?", ["The team's appetite for extra work", "How much risk the organisation will accept", "The number of risks logged on the register", "The budget set aside for risk work"], 1, "Tolerance."),
    q(C, "Changing the plan to eliminate a risk is?", ["Mitigate", "Avoid", "Transfer", "Accept"], 1, "Remove the cause."),
    q(C, "Reducing likelihood or impact is?", ["Avoid", "Mitigate", "Accept", "Transfer"], 1, "Reduce."),
    q(C, "Buying insurance or using a fixed-price contract is?", ["Avoid", "Transfer", "Mitigate", "Accept"], 1, "Shift impact."),
    q(C, "Acknowledging a risk and setting aside contingency is?", ["Passive acceptance", "Active acceptance", "Transfer", "Avoid"], 1, "Reserve."),
    q(C, "Doing nothing but acknowledging a risk is?", ["Active acceptance", "Passive acceptance", "Mitigation", "Avoidance"], 1, "Deal with it if it happens."),
    q(C, "A risk outside the project's authority should be?", ["Ignored", "Escalated", "Transferred", "Accepted"], 1, "Escalate."),
    q(C, "Switching from a beta library to a proven one is?", ["Mitigate", "Avoid", "Transfer", "Accept"], 1, "Eliminates the risk."),
    q(C, "Building a mock of a vendor API to keep working if it's late is?", ["Avoid", "Mitigate", "Transfer", "Escalate"], 1, "Reduce impact."),
    q(C, "Strategies for opportunities?", ["Avoid and transfer", "Exploit, enhance, share, accept", "Mitigate, and only mitigate", "None — opportunities aren't managed"], 1, "Positive risks."),
    q(C, "A contingency plan is?", ["The main project plan", "What to do if the risk occurs", "The project budget", "The project schedule"], 1, "Plan B."),
    q(C, "A trigger is?", ["A part of a mechanical mechanism", "A signal that a risk is occurring or about to", "A milestone in the project schedule", "A reserve of budget for the risk"], 1, "Warning sign."),
    q(C, "A fallback plan is used when?", ["Always, right from the start", "The contingency plan doesn't work", "Before any risk has appeared", "Never, in practice"], 1, "Plan C."),
    q(C, "Transferring risk usually?", ["Eliminates the risk entirely from the project", "Shifts impact to a third party, often at a cost", "Ignores the risk until it actually happens", "Doubles the overall exposure of the project"], 1, "Still exists."),
    q(D, "What does a risk register contain?", ["Salaries, grades and managers for each risk owner", "ID, description, owner, likelihood, impact, response, status", "The code, services and repositories that each risk affects", "The schedule and attendees for each of the risk reviews"], 1, "Tracking."),
    q(D, "Every risk should have?", ["A colour", "An owner", "A budget", "A sprint"], 1, "Accountability."),
    q(D, "How often should risks be reviewed?", ["Once, at kickoff", "Regularly, e.g. weekly", "Never, once logged", "At the end of the project"], 1, "Cadence."),
    q(D, "A risk that has occurred becomes?", ["A milestone", "An issue", "An opportunity", "A requirement"], 1, "Now happening."),
    q(D, "Residual risk is?", ["A risk that's been eliminated", "Risk remaining after the response", "A brand-new risk", "Zero risk"], 1, "Leftover."),
    q(D, "Secondary risks are?", ["Low-priority, minor risks on the register", "Risks created by implementing a response", "Old risks carried over from past projects", "Issues that have already occurred"], 1, "Side effects."),
    q(D, "Risks that have passed should be?", ["Kept active forever", "Closed/retired", "Escalated", "Doubled"], 1, "Clean register."),
    q(D, "Top risks should be reported to stakeholders with?", ["Nothing — just the list", "Trend, response and any asks", "Who's to blame for each", "Scores, and nothing else"], 1, "Actionable."),
    q(D, "Risk vs issue?", ["They're the same thing, named differently", "A risk may happen; an issue is happening", "An issue is in the future; a risk is now", "A risk is in the past; an issue is now"], 1, "Timing."),
    q(D, "Risk burndown charts show?", ["Open bugs over the life of the project", "Total risk exposure falling over time", "Team velocity across the sprints", "Budget spent over the project's life"], 1, "Exposure."),
    q(D, "Why share risks openly instead of hiding them?", ["The PMO requires it in every status report", "Early visibility enables help and decisions", "To scare stakeholders into taking action", "There's no real reason to share them"], 1, "Transparency."),
    q(D, "Risk audits check?", ["The quality of the code being written", "Whether risk processes and responses work", "Salaries and grades of the risk owners", "Sprint velocity across the teams"], 1, "Process review."),
    q(B, "Impact 5, likelihood 2 vs impact 2, likelihood 5. Same score?", ["No — they're different risks, so different scores", "Yes — 10 each, though context may favour the high-impact one", "They're different types, so they can't be compared", "Neither score matters, since both are only estimates"], 1, "Equal score."),
    q(C, "Adding redundancy (e.g. a second region) is?", ["Avoid", "Mitigate", "Accept", "Transfer"], 1, "Reduce impact."),
    q(A, "SWOT's threats correspond to?", ["Internal weaknesses", "External risks", "Strengths", "Opportunities"], 1, "External negatives."),
  ],
};
