import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Compensation Philosophy and Bands";
const B = "Total Rewards";
const C = "Pay Equity and Advocacy";
const D = "Conversations About Pay";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "compensation-and-benefits",
  idPrefix: "tpm.comp",
  questions: [
    q(A, "A compensation philosophy defines?", ["Office perks", "How the company pays relative to the market and why", "Holiday rules", "Org chart"], 1, "Pay strategy."),
    q(A, "'Lead the market' means paying?", ["Below market", "Above market rates", "At minimum wage", "Only equity"], 1, "Attract talent."),
    q(A, "A salary band defines?", ["Music", "Minimum, midpoint and maximum pay for a level", "Bonus only", "Team size"], 1, "Range."),
    q(A, "Salary bands are based on?", ["Guesswork", "Market benchmarking data", "Manager preference", "Seniority only"], 1, "Data."),
    q(A, "Compa-ratio formula?", ["Midpoint ÷ salary", "Salary ÷ band midpoint", "Salary − minimum", "Max ÷ min"], 1, "Position vs midpoint."),
    q(A, "Salary $110k, midpoint $100k. Compa-ratio?", ["0.9", "1.1", "1.0", "0.1"], 1, "110/100."),
    q(A, "Salary $90k, midpoint $100k. Compa-ratio?", ["1.1", "0.9", "1.0", "9.0"], 1, "Below midpoint."),
    q(A, "Compa-ratio of 1.0 means?", ["Underpaid", "Paid at the band midpoint", "Overpaid", "No band"], 1, "Midpoint."),
    q(A, "Range penetration shows?", ["Bonus %", "Where a salary sits within the band from min to max", "Equity", "Tax"], 1, "Position in range."),
    q(A, "Band $80k–$120k, salary $100k. Range penetration?", ["25%", "50%", "75%", "100%"], 1, "(100−80)/(120−80)."),
    q(A, "Pay transparency laws often require?", ["Hiding pay", "Posting salary ranges in job ads", "Equal pay for all levels", "No bonuses"], 1, "Disclosure."),
    q(A, "Why use levels and bands?", ["Bureaucracy", "Consistency and fairness in pay decisions", "Lower pay", "Faster hiring only"], 1, "Structure."),
    q(B, "Total compensation includes?", ["Base salary only", "Base, variable pay, equity, benefits and perks", "Bonus only", "Equity only"], 1, "Total rewards."),
    q(B, "Variable pay includes?", ["Base salary", "Bonuses, commissions, profit sharing", "Health insurance", "PTO"], 1, "Performance-linked."),
    q(B, "RSUs are?", ["Cash bonuses", "Restricted Stock Units — company shares granted subject to vesting", "Insurance", "Loans"], 1, "Equity."),
    q(B, "Stock options give?", ["Free shares immediately", "The right to buy shares at a set (strike) price", "Cash", "Insurance"], 1, "Option to buy."),
    q(B, "A common vesting schedule?", ["Immediate", "Four years with a one-year cliff", "Ten years, no cliff", "Monthly from day one always"], 1, "Typical."),
    q(B, "A one-year cliff means?", ["Vest daily", "Nothing vests until one year, then a chunk vests", "Lose all after a year", "Vest double"], 1, "Retention."),
    q(B, "Which is a benefit?", ["Base salary", "Health insurance and retirement contributions", "Commission", "Stock price"], 1, "Benefits."),
    q(B, "Non-financial rewards include?", ["Salary", "Growth, flexibility, recognition and meaningful work", "Bonuses", "Equity"], 1, "Intrinsic."),
    q(B, "Learning budgets are part of?", ["Base pay", "Benefits/total rewards", "Equity", "Tax"], 1, "Development."),
    q(B, "Retirement matching (e.g. 401(k) match) is?", ["Variable pay", "A benefit", "Equity", "Commission"], 1, "Benefit."),
    q(B, "Why do non-financial rewards matter for retention?", ["They don't", "People leave over growth, culture and flexibility, not just pay", "Cheaper", "Legal"], 1, "Holistic."),
    q(B, "A sign-on bonus is typically used to?", ["Reward tenure", "Attract a candidate or offset forfeited compensation", "Punish", "Replace salary"], 1, "Attraction."),
    q(C, "Pay equity means?", ["Everyone paid the same", "Comparable pay for comparable work regardless of protected characteristics", "Pay by seniority", "Pay by negotiation"], 1, "Fairness."),
    q(C, "Pay compression occurs when?", ["Pay rises evenly", "New hires' pay approaches or exceeds experienced staff's", "Bonuses stop", "Bands widen"], 1, "Market drift."),
    q(C, "A high performer earns 20% less than a new peer at the same level. TPM should?", ["Ignore", "Gather data and advocate with HR for an adjustment", "Tell the new peer", "Reduce the new peer's pay"], 1, "Advocacy."),
    q(C, "Data for pay advocacy includes?", ["Gossip", "Market rates, performance evidence and internal comparisons", "Feelings", "Social media"], 1, "Evidence."),
    q(C, "Equal pay laws require?", ["Same pay for everyone", "Equal pay for equal (or substantially similar) work", "Pay by tenure", "Pay transparency only"], 1, "Law."),
    q(C, "Pay equity audits?", ["Are illegal", "Analyse pay gaps across groups to find and fix inequities", "Set bonuses", "Fire people"], 1, "Review."),
    q(C, "Relying on negotiation alone to set pay risks?", ["Fairness", "Inequity, since some groups negotiate less or are penalised for it", "Lower costs", "Nothing"], 1, "Bias."),
    q(C, "When should managers raise pay concerns?", ["Never", "During compensation cycles or when a retention risk appears", "Only at exit", "Only annually by the employee"], 1, "Timing."),
    q(C, "Off-cycle pay adjustments are justified for?", ["Favourites", "Retention risk or correcting inequities", "Never", "Birthdays"], 1, "Exceptions."),
    q(C, "Should managers share other employees' salaries?", ["Yes", "No", "Only seniors", "Only in reviews"], 1, "Confidential."),
    q(C, "Promotion should typically come with?", ["No change", "Movement into the next level's band", "A pay cut", "Only a title"], 1, "Level change."),
    q(D, "Why separate performance feedback from pay conversations?", ["Rules", "People focus on the number and miss the feedback", "Faster", "Legal"], 1, "Attention."),
    q(D, "Explaining how pay is set helps?", ["Nothing", "Build trust and understanding", "Lower pay", "Avoid questions"], 1, "Transparency."),
    q(D, "A team member asks why their raise was small. Good response?", ["Ignore", "Explain the factors (band position, performance, budget) and how to grow", "Blame HR", "Promise more"], 1, "Clarity."),
    q(D, "Avoid in pay conversations?", ["Facts", "Promises you can't keep", "Explaining bands", "Listening"], 1, "Credibility."),
    q(D, "Discussing promotion criteria in a pay conversation helps?", ["Nothing", "Show a concrete path to higher pay", "Confuse", "Delay"], 1, "Path forward."),
    q(D, "A candidate asks how equity works in their offer. TPM should?", ["Guess", "Explain basics (vesting, cliff) and point to HR/recruiter for details", "Refuse", "Promise value"], 1, "Accurate info."),
    q(D, "Merit increases are typically tied to?", ["Tenure only", "Performance and position in band", "Age", "Location only"], 1, "Merit."),
    q(D, "Cost-of-living adjustments differ from merit raises because?", ["Same", "COLAs reflect inflation; merit reflects performance", "COLAs are bonuses", "Merit is inflation"], 1, "Purpose."),
    q(B, "Perks like free lunch are?", ["Base pay", "Minor parts of total rewards", "Equity", "Required"], 1, "Perks."),
    q(A, "Geographic pay differentials adjust pay for?", ["Performance", "Local labour market and cost of living", "Age", "Seniority"], 1, "Location."),
    q(A, "Broadbanding means?", ["Many narrow bands", "Fewer, wider pay bands", "No bands", "Bonus only"], 1, "Flexibility."),
    q(C, "Unexplained pay gaps between demographic groups indicate?", ["Fairness", "Potential pay inequity needing review", "Nothing", "Good negotiation"], 1, "Investigate."),
    q(B, "Paid parental leave is part of?", ["Variable pay", "Benefits", "Equity", "Commission"], 1, "Benefit."),
    q(D, "Total rewards statements help employees?", ["Nothing", "See the full value of their compensation", "Negotiate others' pay", "Avoid taxes"], 1, "Visibility."),
    q(A, "A salary above the band maximum is called?", ["Green-circled", "Red-circled", "Midpoint", "Compressed"], 1, "Above max."),
  ],
};
