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
    q(A, "What do story points measure?", ["Hours of work needed to finish each story", "Relative size: effort, complexity, uncertainty", "Lines of code that the story will need", "Cost of each story in dollars and cents"], 1, "Relative."),
    q(A, "Why use a Fibonacci-like scale (1, 2, 3, 5, 8, 13)?", ["It's tradition carried over from Scrum", "Bigger items are less precise, so gaps widen", "Jira requires that exact scale", "It makes the maths easier"], 1, "Reflects uncertainty."),
    q(A, "How does Planning Poker reduce anchoring?", ["The manager decides first, then others follow", "Everyone reveals estimates at the same time", "The lowest estimate always wins", "The tool averages the votes automatically"], 1, "Simultaneous reveal."),
    q(A, "In Planning Poker, what happens when estimates differ widely?", ["Take the average of all the estimates", "Outliers explain their reasoning, then re-vote", "The manager picks the final number", "Skip the story until the next sprint"], 1, "Discussion surfaces knowledge."),
    q(A, "T-shirt sizing (XS–XL) is best for?", ["Precise sprint-level planning", "Quick, high-level early estimates", "Budgets accurate to the cent", "Payroll calculations"], 1, "Coarse."),
    q(A, "Affinity estimation is useful for?", ["Sizing a single story in great detail", "Sizing many items quickly by grouping them", "Setting the overall project budget", "Ranking the project's main risks"], 1, "Bulk sizing."),
    q(A, "Why not convert story points directly to hours?", ["Scrum doesn't allow it under any circumstances", "It loses relativity and invites false precision", "It's far too hard to calculate accurately", "Jira prevents the conversion in its settings"], 1, "Relative ≠ time."),
    q(A, "Who should estimate stories?", ["The project manager", "The team doing the work", "The paying customer", "The HR department"], 1, "Doers estimate."),
    q(A, "A 13-point story in a team whose sprints average 20 points suggests?", ["It's fine just as it is", "Consider splitting — large and uncertain", "It's too small to bother estimating", "Delete it from the product backlog"], 1, "Split big items."),
    q(A, "A reference story helps by?", ["Nothing in particular for the team", "A shared baseline (e.g. 'this one's a 3')", "Setting salaries by each person's output", "Replacing estimates with fixed sizes"], 1, "Calibration."),
    q(B, "What is velocity?", ["Lines of code written per day", "Story points completed per sprint", "Hours worked per sprint", "Bugs fixed per sprint"], 1, "Throughput."),
    q(B, "Backlog 120 points, average velocity 20. Forecast?", ["4 sprints", "6 sprints", "12 sprints", "20 sprints"], 1, "120 / 20."),
    q(B, "Velocities 15, 20, 25 for a 100-point backlog. Forecast range?", ["4 sprints exactly", "About 4 to 6.7 sprints", "10 sprints", "2 sprints"], 1, "100/25 to 100/15."),
    q(B, "Should you compare velocity between teams?", ["Yes — it shows the best teams", "No — points are team-specific", "Only on a monthly basis", "Only for senior teams"], 1, "Different scales."),
    q(B, "Using velocity as a performance target leads to?", ["Better estimates", "Point inflation", "Faster delivery", "Nothing"], 1, "Goodhart's Law."),
    q(B, "Why average velocity over several sprints?", ["It's simply a tradition in Scrum", "Single sprints vary; averages are steadier", "The framework requires a rolling average", "It makes sprint planning much faster"], 1, "Smooth noise."),
    q(B, "Next sprint has two people on holiday. Velocity plan?", ["Plan the same as the average", "Adjust down for reduced availability", "Increase it to compensate", "Ignore holidays entirely"], 1, "Capacity-adjusted."),
    q(B, "Burn-up charts show?", ["Open bugs over time for the team", "Completed work vs total scope over time", "Salaries and costs over time", "Risks opened and closed over time"], 1, "Progress and scope changes."),
    q(B, "Forecasting with a range is better because?", ["It's vague, so it's safer for the team", "It communicates uncertainty honestly", "PMI requires every forecast as a range", "It's easier to calculate than a date"], 1, "Ranges."),
    q(C, "Three-point estimation uses?", ["Three people estimating together", "Optimistic, most likely and pessimistic values", "Estimates from three past sprints", "Estimates from three different teams"], 1, "O, M, P."),
    q(C, "PERT weighted average formula?", ["(O + M + P) / 3", "(O + 4M + P) / 6", "(O + P) / 2", "M × 3"], 1, "Beta distribution."),
    q(C, "O = 2, M = 4, P = 12. PERT estimate?", ["4", "5", "6", "6.5"], 1, "(2 + 16 + 12) / 6 = 5."),
    q(C, "O = 2, M = 4, P = 12. Triangular average?", ["5", "6", "4", "8"], 1, "(2 + 4 + 12) / 3 = 6."),
    q(C, "PERT standard deviation approximation?", ["(P + O) / 2", "(P − O) / 6", "(P − O) / 2", "M / 6"], 1, "Spread."),
    q(C, "O = 4, P = 16. Standard deviation?", ["1", "2", "4", "6"], 1, "(16 − 4) / 6."),
    q(C, "A very wide gap between O and P signals?", ["High certainty in the estimate", "High uncertainty and risk", "A good, reliable estimate", "Nothing in particular"], 1, "Investigate."),
    q(C, "Why weight M by 4 in PERT?", ["It's an arbitrary weighting from the 1950s", "The most likely value is the most probable", "PMI requires a weight of exactly 4", "It makes the formula easier to work out"], 1, "Beta weighting."),
    q(C, "O = 3, M = 6, P = 15. PERT?", ["6", "7", "8", "8.5"], 1, "(3 + 24 + 15) / 6 = 7."),
    q(D, "Analogous estimation uses?", ["Summing detailed task estimates", "Actuals from similar past projects", "Unit rates times quantities", "Random numbers within a range"], 1, "Top-down."),
    q(D, "Analogous estimation trade-off?", ["Slow and accurate", "Fast but less accurate", "Always exact", "Expensive"], 1, "Quick."),
    q(D, "Parametric estimation example?", ["Gut feel from the lead engineer on the team", "2 days per endpoint × 15 endpoints = 30 days", "A round of Planning Poker with the whole team", "A Wideband Delphi session with the experts"], 1, "Unit rate."),
    q(D, "Bottom-up estimation?", ["Uses actual figures from similar past projects", "Sums detailed task estimates from the WBS", "Uses a single top-down number from leadership", "Relies on guesswork from the project manager"], 1, "Detailed."),
    q(D, "Bottom-up trade-off?", ["Fast, but usually inaccurate", "More accurate, but time-consuming", "Always wrong in practice", "Free and almost instant"], 1, "Effort vs accuracy."),
    q(D, "Wideband Delphi involves?", ["A single expert's opinion, taken once", "Anonymous rounds with discussion until convergence", "Calculating the team's velocity per sprint", "Reading burn-down charts from past projects"], 1, "Structured expert judgement."),
    q(D, "#NoEstimates approaches forecast using?", ["Story points completed per sprint", "Throughput (items completed per period)", "Hours logged per person per week", "Budget spent per month on the work"], 1, "Count items."),
    q(D, "Which technique suits very early roadmap planning?", ["Bottom-up", "T-shirt sizing or analogous", "PERT for each task", "Monte Carlo per line"], 1, "Coarse first."),
    q(D, "Monte Carlo forecasting uses?", ["A single best-guess estimate from the team", "Many simulated runs from history, giving probabilities", "Guessing at a likely range of possible dates", "Velocity from the last sprint, and nothing else"], 1, "Probabilistic dates."),
    q(E, "The cone of uncertainty says?", ["Estimates are always accurate if done carefully", "Early estimates vary widely; they narrow as work goes on", "Uncertainty grows steadily as the project goes on", "It only applies to hardware and construction projects"], 1, "Up to ~4× early."),
    q(E, "Best way to communicate a forecast?", ["A single committed date", "A range with a confidence level", "No date at all", "The best-case date only"], 1, "Honesty."),
    q(E, "What is a spike?", ["A defect found during system testing", "A time-boxed investigation to reduce uncertainty", "A full sprint of work on a single feature", "A bonus paid to the team for good delivery"], 1, "Research."),
    q(E, "Padding every task leads to?", ["Accurate, reliable plans for every task", "Padding gets used up (Parkinson's Law)", "Early delivery of most of the tasks", "Nothing in particular for the schedule"], 1, "Work expands."),
    q(E, "Better than padding every task?", ["No buffer at all, to keep pressure on", "A risk-based contingency at project level", "Doubling every single task estimate", "Guessing a buffer size at the end"], 1, "Shared buffer."),
    q(E, "Leadership pushes to cut an estimate in half without changing scope. Response?", ["Agree and commit to the new, halved date", "Explain the risk; offer scope or resource options", "Pad the remaining tasks even more to compensate", "Ignore the request and carry on as planned"], 1, "Estimates aren't negotiable alone."),
    q(E, "Why re-estimate as you learn?", ["It's bureaucracy for the PMO", "Estimates improve with information", "It's required by the framework", "To avoid doing the work"], 1, "Progressive refinement."),
    q(E, "Tracking estimate accuracy helps?", ["Assigning blame for misses", "Calibrating future estimates", "Setting pay for estimators", "Nothing in particular"], 1, "Learning."),
    q(E, "Planning fallacy means?", ["Planning is a waste of time for most teams", "People tend to underestimate how long tasks take", "Plans are usually perfect if done in detail", "People always overestimate how long tasks take"], 1, "Optimism bias."),
    q(E, "'80% confident between 6 and 8 weeks' communicates?", ["Complete certainty about delivery", "A probability-based range", "A firm guarantee of delivery", "Nothing useful"], 1, "Confidence."),
    q(E, "Unknown unknowns are best handled by?", ["Ignoring them until they finally appear", "Management reserve and iterative delivery", "More precise and detailed up-front estimates", "Overtime from the team when they appear"], 1, "Buffer and learn."),
    q(E, "Estimating a technology the team has never used?", ["Estimate it exactly the same as usual", "Expect wider ranges; consider a spike first", "Give it a smaller estimate to be ambitious", "Skip estimating it until it's been built"], 1, "Novelty adds risk."),
    q(A, "Relative estimation works because?", ["It's very precise for every item on the backlog", "People compare sizes better than they predict time", "It's required by every Agile framework in use", "It's faster to type story points into Jira"], 1, "Comparison."),
  ],
};
