import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Defect Lifecycle";
const B = "Writing a Good Defect Report";
const C = "Severity vs Priority";
const D = "Defect Metrics and Triage";

export const pool: TopicPool = {
  kind: "topic",
  subject: "sdet",
  topicSlug: "defect-management",
  idPrefix: "sdet.defect",
  questions: [
    q(A, "What is the first status of a newly logged defect?", ["Closed", "New", "Fixed", "Verified"], 1, "Start of lifecycle."),
    q(A, "Who usually verifies a fix before closing a defect?", ["The developer", "The tester", "The customer", "Nobody"], 1, "Independent confirmation."),
    q(A, "A retest of a fix fails. New status?", ["Closed", "Reopened", "Deferred", "Duplicate"], 1, "Back to the developer."),
    q(A, "A valid defect postponed to a future release is?", ["Rejected", "Deferred", "Closed", "Duplicate"], 1, "Valid but later."),
    q(A, "The developer says the behaviour is as designed. Status?", ["Fixed, pending retest", "Rejected / Not a bug", "Reopened for review", "Deferred to later"], 1, "Not a defect."),
    q(A, "The same issue was already logged. Status?", ["New", "Duplicate", "Deferred", "Fixed"], 1, "Link to original."),
    q(A, "What follows 'Fixed'?", ["Closed immediately", "Retest / Ready for test", "New", "Rejected"], 1, "Tester verifies."),
    q(A, "The developer can't reproduce the issue. Common status?", ["Fixed and closed", "Cannot Reproduce (needs info)", "Closed as duplicate", "Deferred to next release"], 1, "Ask for details."),
    q(A, "Which order is typical?", ["New → Closed → Fixed → Assigned", "New → Assigned → Open → Fixed → Retest → Verified → Closed", "New → Fixed → Assigned → Open → Closed → Retest", "Open → New → Retest → Fixed → Assigned → Closed"], 1, "Standard flow."),
    q(A, "Status names differ between tools. What stays consistent?", ["Nothing — every tool differs fully", "The flow: report → fix → verify → close", "The colours used for each status", "The format of the defect IDs"], 1, "Same concept."),
    q(A, "A deferred defect should be?", ["Deleted from the tracker", "Tracked and revisited in a later release", "Closed permanently as won't fix", "Ignored until a customer complains"], 1, "Still valid."),
    q(A, "Who typically assigns defects to developers?", ["End users", "A lead or triage group", "The CI server", "Testers' managers only"], 1, "Triage."),
    q(B, "What makes a good defect title?", ["\"It's broken\" plus a screenshot", "Short and specific: what, where, and when", "Written in capitals so it stands out", "A long narrative of everything tried"], 1, "Searchable summary."),
    q(B, "Which detail is most critical for reproduction?", ["The tester's view of the impact", "Numbered steps to reproduce", "The font used in the report", "Notes from the stand-up"], 1, "Reproducibility."),
    q(B, "Why include environment details?", ["It fills out the report template nicely", "Bugs often depend on build, browser, OS or data", "The law requires full environment details", "So the ops team can be held responsible"], 1, "Context."),
    q(B, "Expected vs actual result shows?", ["How severe the defect is for the system", "Exactly how it differs from what's required", "How urgent the fix is for the business", "Who owns the fix and when it's due"], 1, "The gap."),
    q(B, "Which evidence helps most?", ["None — a clear description is enough", "Screenshots, logs, videos, request/response", "Opinions from other testers on the team", "Email threads discussing the issue"], 1, "Proof."),
    q(B, "How many defects per report?", ["As many as possible", "One", "Five", "Ten"], 1, "One issue per report."),
    q(B, "What tone should a report have?", ["Blaming", "Factual and neutral", "Sarcastic", "Urgent always"], 1, "Professional."),
    q(B, "A report says 'Checkout broken'. Likely outcome?", ["A fast fix from the developer", "Bounced back for missing details", "Auto-closed as already fixed", "Escalated straight to the PO"], 1, "Too vague."),
    q(B, "Why link the defect to a test case or requirement?", ["It's decoration in the tracker", "Traceability and targeted retesting", "Java requires the link", "It speeds up builds"], 1, "Context."),
    q(B, "An intermittent bug should include?", ["Nothing special beyond the steps", "How often it occurs and any patterns", "Only a short, clear title", "A guess at the likely fix"], 1, "Frequency."),
    q(B, "Before logging, a tester should?", ["Log it immediately so nothing is lost", "Check for duplicates; confirm it reproduces", "Try to fix it themselves before logging", "Escalate it to management straight away"], 1, "Avoid duplicates."),
    q(C, "What is severity?", ["How urgently the business needs it fixed", "Technical impact on the system", "Who found the defect", "How long a fix will take"], 1, "Impact."),
    q(C, "What is priority?", ["Technical impact on the system", "How urgently the business needs a fix", "How long the defect has been open", "How many tests it affects"], 1, "Urgency."),
    q(C, "Who usually sets severity?", ["Product owner", "Tester", "Customer", "HR"], 1, "Technical judgement."),
    q(C, "Who usually sets priority?", ["The tester, alone", "Product owner or lead", "The build pipeline", "The DBA"], 1, "Business judgement."),
    q(C, "Company name misspelled on the homepage. Severity/priority?", ["High severity, low priority", "Low severity, high priority", "High severity, high priority", "Low severity, low priority"], 1, "Cosmetic but visible."),
    q(C, "Crash in a rarely used report being retired next month?", ["Low severity, high priority", "High severity, low priority", "Low severity, low priority", "High severity, high priority"], 1, "Severe but not urgent."),
    q(C, "Payment fails for all users in production?", ["Low severity, low priority", "High severity, high priority", "Low severity, high priority", "High severity, low priority"], 1, "Critical and urgent."),
    q(C, "Are severity and priority independent?", ["No — a high one always means the other", "Yes — they measure different things", "Only in Agile teams using Jira", "Only for UI and cosmetic defects"], 1, "Different axes."),
    q(C, "A blocker severity means?", ["A cosmetic issue on a single page", "Key testing or usage can't continue", "A minor inconvenience with a workaround", "A trivial typo in a label"], 1, "Blocks progress."),
    q(C, "A misaligned icon is typically?", ["Critical", "Trivial/minor", "Blocker", "Major"], 1, "Cosmetic."),
    q(C, "Can priority change over time?", ["No — it's fixed when logged", "Yes — as business context changes", "Only severity can change", "Only before triage"], 1, "Context-dependent."),
    q(C, "Data corruption in rare conditions is usually?", ["Trivial", "High severity", "Low severity", "Not a defect"], 1, "Serious impact."),
    q(D, "What happens in a triage meeting?", ["Code reviews of each fix submitted since last week", "New defects reviewed, validated, prioritised, assigned", "Hiring decisions and interviews for the QA team", "A sprint retrospective on the quality trend"], 1, "Defect flow."),
    q(D, "What does a high reopen rate suggest?", ["Fixes are excellent and well tested", "Incomplete fixes or unclear reports", "There are too few testers on the team", "Delivery is getting faster each sprint"], 1, "Quality signal."),
    q(D, "Mean time to fix measures?", ["Average time to retest a fix", "Average time from report to fix", "Average build time per fix", "How often releases go out"], 1, "Responsiveness."),
    q(D, "Defect leakage tracks?", ["Defects found in code reviews", "Defects that escaped to production", "Duplicate defects logged", "Rejected defects"], 1, "Escapes."),
    q(D, "Why do root cause analysis on escaped defects?", ["To find someone to blame for the escape", "To improve the process and catch them earlier", "It's paperwork required for the audit", "Java requires it for production bugs"], 1, "Prevention."),
    q(D, "Open defects by severity helps?", ["Nothing", "Assess release readiness", "Count testers", "Estimate salaries"], 1, "Risk view."),
    q(D, "Defect removal efficiency is?", ["Defects found ÷ number of testers", "Found before release ÷ total defects", "Fixes completed per day", "Defects found in production only"], 1, "Higher is better."),
    q(D, "Many 'Rejected' defects suggest?", ["Testing is close to perfect", "Requirements are misunderstood or unclear", "Developers aren't trying hard enough", "Nothing in particular"], 1, "Alignment issue."),
    q(D, "Defect ageing shows?", ["The testers' ages", "How long defects stay open", "The age of the code", "The age of the release"], 1, "Stale defects."),
    q(D, "Defect clustering principle says?", ["Defects are spread evenly", "A few modules hold most defects", "New code has no defects", "Defects only appear in the UI"], 1, "Pareto-like."),
    q(D, "Which tool commonly tracks defects?", ["Photoshop", "Jira", "Word", "Paint"], 1, "Issue trackers."),
    q(A, "A closed defect reappears in a later build. Typical action?", ["Ignore it — it was closed", "Reopen it or log a linked regression", "Mark it a duplicate of itself", "Delete the old record"], 1, "Regression."),
    q(B, "Including request/response data in an API defect helps?", ["Nothing much beyond the title", "Devs see exactly what was sent and returned", "It hides the issue from other teams", "It slows the investigation down"], 1, "Precise evidence."),
    q(C, "Severity levels commonly used?", ["Red, Amber and Green statuses", "Critical/Blocker, Major, Minor, Trivial", "Yes or No, depending on impact", "Grades from A through Z"], 1, "Typical scale."),
    q(D, "Defects found per test cycle trending down suggests?", ["Quality is getting steadily worse", "Stabilising quality, if effort is constant", "Testing has effectively stopped", "Nothing in particular"], 1, "Trend interpretation."),
  ],
};
