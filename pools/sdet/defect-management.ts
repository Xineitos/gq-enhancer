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
    q(A, "The developer says the behaviour is as designed. Status?", ["Fixed", "Rejected / Not a bug", "Reopened", "Verified"], 1, "Not a defect."),
    q(A, "The same issue was already logged. Status?", ["New", "Duplicate", "Deferred", "Fixed"], 1, "Link to original."),
    q(A, "What follows 'Fixed'?", ["Closed immediately", "Retest / Ready for test", "New", "Rejected"], 1, "Tester verifies."),
    q(A, "The developer can't reproduce the issue. Common status?", ["Fixed", "Cannot Reproduce (needs more info)", "Closed", "Verified"], 1, "Ask for details."),
    q(A, "Which order is typical?", ["New → Closed → Fixed", "New → Assigned → Open → Fixed → Retest → Verified → Closed", "Fixed → New → Open", "Open → New → Closed"], 1, "Standard flow."),
    q(A, "Status names differ between tools. What stays consistent?", ["Nothing", "The flow: report → fix → verify → close", "Colours", "IDs"], 1, "Same concept."),
    q(A, "A deferred defect should be?", ["Deleted", "Tracked and revisited in a later release", "Closed forever", "Ignored"], 1, "Still valid."),
    q(A, "Who typically assigns defects to developers?", ["End users", "A lead or triage group", "The CI server", "Testers' managers only"], 1, "Triage."),
    q(B, "What makes a good defect title?", ["'It's broken'", "Short and specific: what fails, where, under what condition", "All caps", "A long story"], 1, "Searchable summary."),
    q(B, "Which detail is most critical for reproduction?", ["Tester's mood", "Numbered steps to reproduce", "Font used", "Meeting notes"], 1, "Reproducibility."),
    q(B, "Why include environment details?", ["Filler", "Bugs often depend on build, browser, OS or data", "Required by law", "To blame ops"], 1, "Context."),
    q(B, "Expected vs actual result shows?", ["Severity", "Exactly how behaviour differs from what's required", "Priority", "Owner"], 1, "The gap."),
    q(B, "Which evidence helps most?", ["None", "Screenshots, logs, videos, request/response captures", "Opinions", "Emails"], 1, "Proof."),
    q(B, "How many defects per report?", ["As many as possible", "One", "Five", "Ten"], 1, "One issue per report."),
    q(B, "What tone should a report have?", ["Blaming", "Factual and neutral", "Sarcastic", "Urgent always"], 1, "Professional."),
    q(B, "A report says 'Checkout broken'. Likely outcome?", ["Fast fix", "Bounced back for missing details", "Auto-closed as fixed", "Nothing"], 1, "Too vague."),
    q(B, "Why link the defect to a test case or requirement?", ["Decoration", "Traceability and targeted retesting", "Required by Java", "Speeds builds"], 1, "Context."),
    q(B, "An intermittent bug should include?", ["Nothing special", "How often it occurs and any patterns observed", "Only a title", "A guess at the fix"], 1, "Frequency."),
    q(B, "Before logging, a tester should?", ["Log immediately", "Search for duplicates and confirm it reproduces", "Fix it", "Email the CEO"], 1, "Avoid duplicates."),
    q(C, "What is severity?", ["Business urgency", "Technical impact of the defect on the system", "Who found it", "Fix time"], 1, "Impact."),
    q(C, "What is priority?", ["Technical impact", "How urgently the business needs it fixed", "Defect age", "Test count"], 1, "Urgency."),
    q(C, "Who usually sets severity?", ["Product owner", "Tester", "Customer", "HR"], 1, "Technical judgement."),
    q(C, "Who usually sets priority?", ["Tester only", "Product owner or lead", "Compiler", "DBA"], 1, "Business judgement."),
    q(C, "Company name misspelled on the homepage. Severity/priority?", ["High/Low", "Low severity, high priority", "High/High", "Low/Low"], 1, "Cosmetic but visible."),
    q(C, "Crash in a rarely used report being retired next month?", ["Low/High", "High severity, low priority", "Low/Low", "None"], 1, "Severe but not urgent."),
    q(C, "Payment fails for all users in production?", ["Low/Low", "High severity, high priority", "Low/High", "High/Low"], 1, "Critical and urgent."),
    q(C, "Are severity and priority independent?", ["No, always equal", "Yes — they measure different things", "Only in Agile", "Only for UI"], 1, "Different axes."),
    q(C, "A blocker severity means?", ["Cosmetic", "Testing or usage of key functionality can't continue", "Minor", "Trivial"], 1, "Blocks progress."),
    q(C, "A misaligned icon is typically?", ["Critical", "Trivial/minor severity", "Blocker", "Major"], 1, "Cosmetic."),
    q(C, "Can priority change over time?", ["No", "Yes — as business context changes", "Only severity can", "Never after logging"], 1, "Context-dependent."),
    q(C, "Data corruption in rare conditions is usually?", ["Trivial", "High severity", "Low severity", "Not a defect"], 1, "Serious impact."),
    q(D, "What happens in a triage meeting?", ["Code reviews", "New defects are reviewed, validated, prioritised and assigned", "Hiring", "Retros"], 1, "Defect flow."),
    q(D, "What does a high reopen rate suggest?", ["Great fixes", "Incomplete fixes or unclear reports", "Too few testers", "Faster delivery"], 1, "Quality signal."),
    q(D, "Mean time to fix measures?", ["Retest time", "Average time from report to fix", "Build time", "Release frequency"], 1, "Responsiveness."),
    q(D, "Defect leakage tracks?", ["Defects found in reviews", "Defects that escaped to production", "Duplicates", "Rejected defects"], 1, "Escapes."),
    q(D, "Why do root cause analysis on escaped defects?", ["Blame", "To improve the process so similar defects are caught earlier", "Paperwork", "Required by Java"], 1, "Prevention."),
    q(D, "Open defects by severity helps?", ["Nothing", "Assess release readiness", "Count testers", "Estimate salaries"], 1, "Risk view."),
    q(D, "Defect removal efficiency is?", ["Defects ÷ testers", "Defects found before release ÷ total defects", "Fixes per day", "Defects in production"], 1, "Higher is better."),
    q(D, "Many 'Rejected' defects suggest?", ["Perfect testing", "Testers misunderstand requirements or requirements are unclear", "Developers are lazy", "Nothing"], 1, "Alignment issue."),
    q(D, "Defect ageing shows?", ["Tester age", "How long defects stay open", "Code age", "Release age"], 1, "Stale defects."),
    q(D, "Defect clustering principle says?", ["Defects are evenly spread", "A small number of modules contain most defects", "No defects in new code", "Defects only in UI"], 1, "Pareto-like."),
    q(D, "Which tool commonly tracks defects?", ["Photoshop", "Jira", "Word", "Paint"], 1, "Issue trackers."),
    q(A, "A closed defect reappears in a later build. Typical action?", ["Ignore", "Reopen it or log a regression linked to the original", "Mark duplicate of itself", "Delete"], 1, "Regression."),
    q(B, "Including request/response data in an API defect helps?", ["Nothing", "Developers see exactly what was sent and returned", "Hide the issue", "Slow down"], 1, "Precise evidence."),
    q(C, "Severity levels commonly used?", ["Red/Blue", "Critical/Blocker, Major, Minor, Trivial", "Yes/No", "A–Z"], 1, "Typical scale."),
    q(D, "Defects found per test cycle trending down suggests?", ["Worse quality", "Stabilising quality (if test effort is constant)", "No testing", "Nothing"], 1, "Trend interpretation."),
  ],
};
