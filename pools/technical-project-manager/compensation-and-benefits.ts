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
    q(A, "A compensation philosophy defines?", ["Which office perks the company offers staff", "How the company pays against the market, and why", "The rules for booking and carrying over holidays", "The reporting lines across the whole org chart"], 1, "Pay strategy."),
    q(A, "'Lead the market' means paying?", ["Below market", "Above market rates", "At minimum wage", "Only equity"], 1, "Attract talent."),
    q(A, "A salary band defines?", ["A playlist for the office, for fun", "Minimum, midpoint and maximum pay for a level", "The bonus percentage, and nothing more", "The size of the team at that level"], 1, "Range."),
    q(A, "Salary bands are based on?", ["Guesswork", "Market benchmarking data", "Manager preference", "Seniority only"], 1, "Data."),
    q(A, "Compa-ratio formula?", ["Midpoint ÷ salary", "Salary ÷ band midpoint", "Salary − minimum", "Max ÷ min"], 1, "Position vs midpoint."),
    q(A, "Salary $110k, midpoint $100k. Compa-ratio?", ["0.9", "1.1", "1.0", "0.1"], 1, "110/100."),
    q(A, "Salary $90k, midpoint $100k. Compa-ratio?", ["1.1", "0.9", "1.0", "9.0"], 1, "Below midpoint."),
    q(A, "Compa-ratio of 1.0 means?", ["Underpaid relative to the market", "Paid at the band midpoint", "Overpaid relative to the band", "Not on any pay band at all"], 1, "Midpoint."),
    q(A, "Range penetration shows?", ["The bonus percentage for the year", "Where pay sits in the band, min to max", "The equity granted to the person", "The tax rate on the salary"], 1, "Position in range."),
    q(A, "Band $80k–$120k, salary $100k. Range penetration?", ["25%", "50%", "75%", "100%"], 1, "(100−80)/(120−80)."),
    q(A, "Pay transparency laws often require?", ["Hiding pay", "Posting salary ranges in job ads", "Equal pay for all levels", "No bonuses"], 1, "Disclosure."),
    q(A, "Why use levels and bands?", ["It's bureaucracy required by HR", "Consistent, fair pay decisions", "It keeps pay as low as possible", "It only speeds up hiring"], 1, "Structure."),
    q(B, "Total compensation includes?", ["Base salary, and nothing else at all", "Base, variable pay, equity, benefits, perks", "Bonuses, and nothing else on top", "Equity grants, and nothing else"], 1, "Total rewards."),
    q(B, "Variable pay includes?", ["Base salary paid every month", "Bonuses, commissions, profit sharing", "Health insurance for the family", "Paid time off each year"], 1, "Performance-linked."),
    q(B, "RSUs are?", ["Cash bonuses paid once a year", "Company shares granted subject to vesting", "An insurance policy for employees", "A low-interest loan from the company"], 1, "Equity."),
    q(B, "Stock options give?", ["Free shares granted immediately", "The right to buy shares at a set (strike) price", "A cash bonus equal to the share price", "An insurance policy linked to the shares"], 1, "Option to buy."),
    q(B, "A common vesting schedule?", ["Immediate", "Four years with a one-year cliff", "Ten years, no cliff", "Monthly from day one always"], 1, "Typical."),
    q(B, "A one-year cliff means?", ["Shares vest daily from the first day", "Nothing vests until one year, then a chunk vests", "Everything is lost after one year of service", "Shares vest at double the normal rate"], 1, "Retention."),
    q(B, "Which is a benefit?", ["The monthly base salary paid to each employee", "Health insurance and retirement contributions", "Sales commission paid on deals that close", "The company's share price on the stock market"], 1, "Benefits."),
    q(B, "Non-financial rewards include?", ["Base salary increases each year for good work", "Growth, flexibility, recognition, meaningful work", "Annual cash bonuses linked to company results", "Equity grants that vest over several years"], 1, "Intrinsic."),
    q(B, "Learning budgets are part of?", ["Base pay, set by the salary band", "Benefits / total rewards", "Equity grants that vest annually", "Tax deductions on salary"], 1, "Development."),
    q(B, "Retirement matching (e.g. 401(k) match) is?", ["Variable pay", "A benefit", "Equity", "Commission"], 1, "Benefit."),
    q(B, "Why do non-financial rewards matter for retention?", ["They don't — only pay really matters to people", "People leave over growth, culture, flexibility, not just pay", "They're cheaper than pay rises, and nothing more than that", "They're a legal requirement for any retention programme"], 1, "Holistic."),
    q(B, "A sign-on bonus is typically used to?", ["Reward long tenure at the company over many years", "Attract a candidate or offset what they forfeit", "Penalise a candidate for negotiating too hard", "Replace part of the base salary in the first year"], 1, "Attraction."),
    q(C, "Pay equity means?", ["Everyone in the company is paid exactly the same", "Similar pay for similar work, regardless of protected traits", "Pay is set purely by seniority and years of service", "Pay is set purely by how well each person negotiates"], 1, "Fairness."),
    q(C, "Pay compression occurs when?", ["Pay rises evenly across every level each year", "New hires' pay nears or beats experienced staff's", "Bonuses stop being paid out to most staff", "Pay bands become wider at every level"], 1, "Market drift."),
    q(C, "A high performer earns 20% less than a new peer at the same level. TPM should?", ["Ignore it — pay isn't the TPM's business", "Gather data; advocate with HR for an adjustment", "Tell the new peer about the difference", "Ask HR to lower the new peer's pay"], 1, "Advocacy."),
    q(C, "Data for pay advocacy includes?", ["Gossip and rumours heard around the office", "Market rates, performance, internal comparisons", "Feelings about what seems fair to the team", "Salary posts seen on social media and forums"], 1, "Evidence."),
    q(C, "Equal pay laws require?", ["The same pay for everyone in the same role", "Equal pay for equal (or substantially similar) work", "Pay that rises strictly with years of tenure", "Pay transparency, and nothing more than that"], 1, "Law."),
    q(C, "Pay equity audits?", ["Illegal in most countries and states", "Analyse pay gaps across groups to find and fix them", "Set the size of the bonus pool for the year", "Identify people who should be let go"], 1, "Review."),
    q(C, "Relying on negotiation alone to set pay risks?", ["Fairer outcomes overall for every single group", "Inequity — some negotiate less or are penalised", "Lower overall salary costs for the company", "Nothing in particular for most of the teams"], 1, "Bias."),
    q(C, "When should managers raise pay concerns?", ["Never — HR handles everything", "In pay cycles, or when a retention risk appears", "Only at the exit interview", "Only once a year, if the employee asks"], 1, "Timing."),
    q(C, "Off-cycle pay adjustments are justified for?", ["Rewarding the manager's favourites", "Retention risk or correcting inequities", "Never — only in the annual cycle", "Birthdays and work anniversaries"], 1, "Exceptions."),
    q(C, "Should managers share other employees' salaries?", ["Yes", "No", "Only seniors", "Only in reviews"], 1, "Confidential."),
    q(C, "Promotion should typically come with?", ["No change in pay at all", "Moving into the next level's band", "A pay cut while they settle in", "A new title, and nothing else"], 1, "Level change."),
    q(D, "Why separate performance feedback from pay conversations?", ["Company rules require two separate meetings", "People fixate on the number and miss the feedback", "It keeps both of the meetings a lot faster", "It's a legal requirement in most countries"], 1, "Attention."),
    q(D, "Explaining how pay is set helps?", ["Nothing in particular", "Build trust and understanding", "Keep pay lower overall", "Avoid awkward questions"], 1, "Transparency."),
    q(D, "A team member asks why their raise was small. Good response?", ["Ignore the question politely and move on", "Explain band position, performance, budget, and how to grow", "Blame HR and the compensation team for the decision", "Promise a much bigger raise in the next cycle"], 1, "Clarity."),
    q(D, "Avoid in pay conversations?", ["Facts", "Promises you can't keep", "Explaining bands", "Listening"], 1, "Credibility."),
    q(D, "Discussing promotion criteria in a pay conversation helps?", ["Nothing in particular for the employee", "Show a concrete path to higher pay", "Confuse the pay conversation further", "Delay the pay discussion until later"], 1, "Path forward."),
    q(D, "A candidate asks how equity works in their offer. TPM should?", ["Guess at how it works and hope it's right", "Explain vesting and cliff; point to HR for details", "Refuse to discuss it until they've accepted", "Promise what the equity will be worth later"], 1, "Accurate info."),
    q(D, "Merit increases are typically tied to?", ["Tenure, and nothing else", "Performance and position in band", "The employee's age", "Location, and nothing else"], 1, "Merit."),
    q(D, "Cost-of-living adjustments differ from merit raises because?", ["They're the same thing with two different names", "COLAs track inflation; merit tracks performance", "COLAs are a type of performance-based bonus", "Merit raises are set to track the inflation rate"], 1, "Purpose."),
    q(B, "Perks like free lunch are?", ["Part of each employee's base pay", "Minor parts of total rewards", "A form of equity in the company", "Required by employment law"], 1, "Perks."),
    q(A, "Geographic pay differentials adjust pay for?", ["Each employee's individual performance", "Local labour market and cost of living", "The employee's age and career stage", "Seniority and tenure in the company"], 1, "Location."),
    q(A, "Broadbanding means?", ["Many narrow bands", "Fewer, wider pay bands", "No bands", "Bonus only"], 1, "Flexibility."),
    q(C, "Unexplained pay gaps between demographic groups indicate?", ["That pay is fair across groups", "Possible pay inequity needing review", "Nothing in particular", "Better negotiation by some groups"], 1, "Investigate."),
    q(B, "Paid parental leave is part of?", ["Variable pay", "Benefits", "Equity", "Commission"], 1, "Benefit."),
    q(D, "Total rewards statements help employees?", ["Nothing in particular beyond their payslip", "See the full value of their compensation", "Negotiate other people's pay on their behalf", "Avoid paying tax on their bonuses"], 1, "Visibility."),
    q(A, "A salary above the band maximum is called?", ["Green-circled", "Red-circled", "Midpoint", "Compressed"], 1, "Above max."),
  ],
};
