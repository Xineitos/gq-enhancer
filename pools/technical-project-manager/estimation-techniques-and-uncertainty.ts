import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Relative Estimation";
const B = "Velocity and Forecasting";
const C = "Three-Point Estimation and PERT";
const D = "Other Techniques";
const E = "Handling Uncertainty";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "estimation-techniques-and-uncertainty",
  idPrefix: "tpm.est",
  questions: [
    q(A, "What do story points measure?", ["Hours", "Relative size: effort, complexity and uncertainty", "Lines of code", "Cost"], 1, "Relative."),
    q(A, "Why use a Fibonacci-like scale (1, 2, 3, 5, 8, 13)?", ["Tradition", "Bigger items are less precise, so gaps widen", "Required by Jira", "Easier maths"], 1, "Reflects uncertainty."),
    q(A, "How does Planning Poker reduce anchoring?", ["Manager decides", "Everyone reveals estimates simultaneously", "Lowest wins", "Average automatically"], 1, "Simultaneous reveal."),
    q(A, "In Planning Poker, what happens when estimates differ widely?", ["Take the average", "Outliers explain their reasoning, then re-vote", "Manager picks", "Skip the story"], 1, "Discussion surfaces knowledge."),
    q(A, "T-shirt sizing (XS–XL) is best for?", ["Precise sprint planning", "Quick, high-level early estimates", "Budgets to the cent", "Payroll"], 1, "Coarse."),
    q(A, "Affinity estimation is useful for?", ["One story", "Sizing many items quickly by grouping them", "Budgets", "Risks"], 1, "Bulk sizing."),
    q(A, "Why not convert story points directly to hours?", ["Illegal", "It loses the relative nature and invites false precision", "Too hard", "Jira prevents it"], 1, "Relative ≠ time."),
    q(A, "Who should estimate stories?", ["The manager", "The team doing the work", "The customer", "HR"], 1, "Doers estimate."),
    q(A, "A 13-point story in a team whose sprints average 20 points suggests?", ["Fine", "Consider splitting — large and uncertain", "Too small", "Delete it"], 1, "Split big items."),
    q(A, "A reference story helps by?", ["Nothing", "Giving a shared baseline (e.g. 'this is a 3')", "Setting salaries", "Replacing estimates"], 1, "Calibration."),
    q(B, "What is velocity?", ["Lines per day", "Story points completed per sprint", "Hours worked", "Bugs fixed"], 1, "Throughput."),
    q(B, "Backlog 120 points, average velocity 20. Forecast?", ["4 sprints", "6 sprints", "12 sprints", "20 sprints"], 1, "120 / 20."),
    q(B, "Velocities 15, 20, 25 for a 100-point backlog. Forecast range?", ["4 sprints exactly", "About 4 to 6.7 sprints", "10 sprints", "2 sprints"], 1, "100/25 to 100/15."),
    q(B, "Should you compare velocity between teams?", ["Yes", "No — points are team-specific", "Only monthly", "Only seniors"], 1, "Different scales."),
    q(B, "Using velocity as a performance target leads to?", ["Better estimates", "Point inflation", "Faster delivery", "Nothing"], 1, "Goodhart's Law."),
    q(B, "Why average velocity over several sprints?", ["Tradition", "Single sprints vary; an average is more reliable", "Required", "Faster"], 1, "Smooth noise."),
    q(B, "Next sprint has two people on holiday. Velocity plan?", ["Same as average", "Adjust down for reduced availability", "Increase", "Ignore"], 1, "Capacity-adjusted."),
    q(B, "Burn-up charts show?", ["Bugs", "Completed work vs total scope over time", "Salaries", "Risks"], 1, "Progress and scope changes."),
    q(B, "Forecasting with a range is better because?", ["It's vague", "It communicates uncertainty honestly", "Required", "Easier"], 1, "Ranges."),
    q(C, "Three-point estimation uses?", ["Three people", "Optimistic, most likely and pessimistic estimates", "Three sprints", "Three teams"], 1, "O, M, P."),
    q(C, "PERT weighted average formula?", ["(O + M + P) / 3", "(O + 4M + P) / 6", "(O + P) / 2", "M × 3"], 1, "Beta distribution."),
    q(C, "O = 2, M = 4, P = 12. PERT estimate?", ["4", "5", "6", "6.5"], 1, "(2 + 16 + 12) / 6 = 5."),
    q(C, "O = 2, M = 4, P = 12. Triangular average?", ["5", "6", "4", "8"], 1, "(2 + 4 + 12) / 3 = 6."),
    q(C, "PERT standard deviation approximation?", ["(P + O) / 2", "(P − O) / 6", "(P − O) / 2", "M / 6"], 1, "Spread."),
    q(C, "O = 4, P = 16. Standard deviation?", ["1", "2", "4", "6"], 1, "(16 − 4) / 6."),
    q(C, "A very wide gap between O and P signals?", ["Certainty", "High uncertainty and risk", "Good estimate", "Nothing"], 1, "Investigate."),
    q(C, "Why weight M by 4 in PERT?", ["Arbitrary", "The most likely value is the most probable outcome", "Required", "Simpler"], 1, "Beta weighting."),
    q(C, "O = 3, M = 6, P = 15. PERT?", ["6", "7", "8", "8.5"], 1, "(3 + 24 + 15) / 6 = 7."),
    q(D, "Analogous estimation uses?", ["Detailed task sums", "Actuals from similar past projects", "Unit rates", "Random numbers"], 1, "Top-down."),
    q(D, "Analogous estimation trade-off?", ["Slow and accurate", "Fast but less accurate", "Always exact", "Expensive"], 1, "Quick."),
    q(D, "Parametric estimation example?", ["Gut feel", "2 days per endpoint × 15 endpoints = 30 days", "Planning Poker", "Delphi"], 1, "Unit rate."),
    q(D, "Bottom-up estimation?", ["Uses past projects", "Sums detailed task estimates from the WBS", "Uses one number", "Guesswork"], 1, "Detailed."),
    q(D, "Bottom-up trade-off?", ["Fast, inaccurate", "More accurate but time-consuming", "Always wrong", "Free"], 1, "Effort vs accuracy."),
    q(D, "Wideband Delphi involves?", ["One expert", "Anonymous estimation rounds with discussion until convergence", "Velocity", "Burn charts"], 1, "Structured expert judgement."),
    q(D, "#NoEstimates approaches forecast using?", ["Story points", "Throughput (items completed per period)", "Hours", "Budgets"], 1, "Count items."),
    q(D, "Which technique suits very early roadmap planning?", ["Bottom-up", "T-shirt sizing or analogous", "PERT for each task", "Monte Carlo per line"], 1, "Coarse first."),
    q(D, "Monte Carlo forecasting uses?", ["One estimate", "Many simulated runs from historical data to give probabilities", "Guessing", "Velocity only"], 1, "Probabilistic dates."),
    q(E, "The cone of uncertainty says?", ["Estimates are always right", "Early estimates vary widely and narrow as work progresses", "Uncertainty grows over time", "Only for hardware"], 1, "Up to ~4× early."),
    q(E, "Best way to communicate a forecast?", ["A single date", "A range with a confidence level", "No date", "Best case only"], 1, "Honesty."),
    q(E, "What is a spike?", ["A defect", "A time-boxed investigation to reduce uncertainty", "A sprint", "A bonus"], 1, "Research."),
    q(E, "Padding every task leads to?", ["Accurate plans", "Padding being consumed (Parkinson's Law)", "Early delivery", "Nothing"], 1, "Work expands."),
    q(E, "Better than padding every task?", ["No buffer", "A risk-based contingency buffer at project level", "Doubling estimates", "Guessing"], 1, "Shared buffer."),
    q(E, "Leadership pushes to cut an estimate in half without changing scope. Response?", ["Agree", "Explain the risk and offer scope or resource options", "Pad more", "Ignore"], 1, "Estimates aren't negotiable alone."),
    q(E, "Why re-estimate as you learn?", ["Bureaucracy", "Estimates improve with information", "Required", "Avoid work"], 1, "Progressive refinement."),
    q(E, "Tracking estimate accuracy helps?", ["Blame", "Calibrate future estimates", "Pay", "Nothing"], 1, "Learning."),
    q(E, "Planning fallacy means?", ["Planning is bad", "People tend to underestimate how long tasks take", "Plans are perfect", "Overestimating always"], 1, "Optimism bias."),
    q(E, "'80% confident between 6 and 8 weeks' communicates?", ["Certainty", "A probability-based range", "A guarantee", "Nothing"], 1, "Confidence."),
    q(E, "Unknown unknowns are best handled by?", ["Ignoring them", "Management reserve and iterative delivery", "Precise estimates", "Overtime"], 1, "Buffer and learn."),
    q(E, "Estimating a technology the team has never used?", ["Same as usual", "Expect wider ranges; consider a spike first", "Smaller estimate", "Skip estimating"], 1, "Novelty adds risk."),
    q(A, "Relative estimation works because?", ["It's precise", "People compare sizes more reliably than they predict absolute time", "It's required", "It's faster to type"], 1, "Comparison."),
  ],
};
