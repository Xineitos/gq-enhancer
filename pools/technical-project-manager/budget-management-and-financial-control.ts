import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Building a Budget";
const B = "Earned Value Management";
const C = "Tracking and Forecasting";
const D = "Vendor Contracts";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "budget-management-and-financial-control",
  idPrefix: "tpm.budget",
  questions: [
    q(A, "Bottom-up budgeting starts from?", ["A senior leader's best guess at the total", "The WBS — costing each work package", "Last year's total budget, plus a margin", "The revenue the project should generate"], 1, "Detailed."),
    q(A, "Typical project cost categories?", ["Salaries for the delivery team, and nothing else", "Labour, cloud, licences, vendors, hardware, travel, training", "Cloud infrastructure costs, and nothing else", "Vendor contracts and invoices, and nothing else"], 1, "Categories."),
    q(A, "A contingency reserve covers?", ["Unknown unknowns nobody predicted", "Identified risks (known unknowns)", "The profit margin on the project", "Salaries for the delivery team"], 1, "Risk-based."),
    q(A, "A management reserve covers?", ["Identified risks in the register", "Unknown unknowns, held by management", "Bonuses for the delivery team", "Overtime paid near the deadline"], 1, "Unforeseen."),
    q(A, "The cost baseline includes?", ["The management reserve, plus every other budget line", "The approved time-phased budget incl. contingency, excl. reserve", "Labour costs for the project team, and nothing else at all", "The revenue forecast for the product in its first year"], 1, "Baseline."),
    q(A, "CapEx is?", ["Day-to-day operating costs of the business", "Spending on long-lived capital assets", "Salaries for the team, and nothing else", "Taxes paid on the project's spending"], 1, "Capital."),
    q(A, "OpEx is?", ["Buying long-lived assets like servers", "Ongoing operating costs, e.g. subscriptions", "Equity grants for staff on the project", "Reserves held back by the finance team"], 1, "Operating."),
    q(A, "Cloud subscription costs are usually?", ["CapEx", "OpEx", "Equity", "Reserve"], 1, "Operating."),
    q(A, "Labour cost estimate formula?", ["People only", "People × rate × time", "Hours ÷ people", "Salary × 2 always"], 1, "Labour."),
    q(A, "Budget at Completion (BAC) is?", ["What has actually been spent", "The total approved budget for the work", "The latest forecast at completion", "The variance from the plan"], 1, "Total budget."),
    q(A, "Who usually controls the contingency reserve?", ["Finance, and only the finance team", "The project manager (within policy)", "The vendors working on the project", "Nobody in particular, it's shared"], 1, "PM-managed."),
    q(B, "Planned Value (PV) is?", ["What has actually been spent so far", "Budgeted cost of work scheduled to date", "The value of the work completed to date", "The latest forecast at completion"], 1, "Plan."),
    q(B, "Earned Value (EV) is?", ["The money actually spent so far", "Budgeted cost of work actually completed", "Budgeted cost of the work that was planned", "Revenue earned from the completed work"], 1, "Progress in money."),
    q(B, "Actual Cost (AC) is?", ["What was planned to be spent", "What has actually been spent", "The approved budget", "The value earned"], 1, "Spend."),
    q(B, "Cost Variance formula?", ["PV − AC", "EV − AC", "AC − EV", "EV − PV"], 1, "CV."),
    q(B, "Schedule Variance formula?", ["EV − AC", "EV − PV", "PV − EV", "AC − PV"], 1, "SV."),
    q(B, "CPI formula?", ["AC / EV", "EV / AC", "PV / EV", "EV / PV"], 1, "Cost efficiency."),
    q(B, "SPI formula?", ["EV / AC", "EV / PV", "PV / EV", "AC / PV"], 1, "Schedule efficiency."),
    q(B, "EV $80k, AC $100k. CV?", ["+$20k", "−$20k", "$180k", "$0"], 1, "80 − 100."),
    q(B, "Negative CV means?", ["Under budget", "Over budget", "Ahead of schedule", "Behind schedule"], 1, "Spent more than earned."),
    q(B, "EV $90k, PV $100k. SV?", ["+$10k", "−$10k", "$190k", "$0"], 1, "Behind schedule."),
    q(B, "CPI of 0.8 means?", ["Under budget by about 20% so far", "$0.80 of value per $1 spent — over budget", "Exactly on budget for the work done", "Ahead of schedule by about 20%"], 1, "Inefficient."),
    q(B, "SPI of 1.2 means?", ["Behind", "Ahead of schedule", "Over budget", "On schedule"], 1, "Faster than planned."),
    q(B, "EAC formula assuming current cost performance continues?", ["BAC × CPI", "BAC / CPI", "AC + BAC", "BAC − CV"], 1, "Typical EAC."),
    q(B, "BAC $200k, CPI 0.8. EAC?", ["$160k", "$250k", "$200k", "$240k"], 1, "200 / 0.8."),
    q(B, "EV $50k, AC $40k. CPI?", ["0.8", "1.25", "1.0", "0.5"], 1, "50 / 40."),
    q(B, "Variance at Completion (VAC) formula?", ["EAC − BAC", "BAC − EAC", "AC − EV", "PV − EV"], 1, "Forecast variance."),
    q(B, "Estimate to Complete (ETC) is?", ["BAC", "EAC − AC", "AC − EV", "PV"], 1, "Remaining cost."),
    q(B, "CPI above 1 and SPI below 1 means?", ["Over budget, but ahead of schedule", "Under budget but behind schedule", "On track for both cost and time", "Over budget and behind schedule"], 1, "Mixed."),
    q(C, "Burn rate is?", ["Velocity", "Spend per period", "Revenue", "Profit"], 1, "Spend speed."),
    q(C, "Budget $120k, burn rate $20k/month. Months of runway?", ["4", "6", "10", "12"], 1, "120 / 20."),
    q(C, "How often should actuals be tracked?", ["At the end of the project only", "Regularly — monthly, or more often for cloud", "Never, once the budget is approved", "Annually, at the financial year end"], 1, "Cadence."),
    q(C, "A financial status report should include?", ["Only the totals, to keep it short and simple", "Variances, causes, forecasts, corrective actions", "Salaries for each member of the project team", "Code changes made by the team in the period"], 1, "Actionable."),
    q(C, "FinOps practices include?", ["Ignoring cloud costs until the year end", "Tagging, budgets/alerts, rightsizing, reservations", "Buying physical servers instead of cloud", "Overprovisioning everything to be safe"], 1, "Cloud cost control."),
    q(C, "Cloud costs are 40% over forecast. First step?", ["Ignore it until the next review", "Analyse by service/tag, find causes, then act", "Delete resources at random to cut spend", "Hide it from finance for now"], 1, "Diagnose."),
    q(C, "Reserved instances / savings plans reduce cost by?", ["Using more capacity than the workload needs", "Committing to usage in return for discounts", "Removing the cost tags from all resources", "Paying the cloud bill later in the year"], 1, "Commitment discounts."),
    q(C, "Rightsizing means?", ["Moving to bigger servers to be safe", "Matching resource sizes to actual usage", "Deleting backups to save storage", "Adding more regions for resilience"], 1, "Efficiency."),
    q(C, "Forecasting costs helps?", ["Nothing", "Avoid surprises and adjust early", "Increase budget automatically", "Avoid tracking"], 1, "Foresight."),
    q(C, "Cost tagging enables?", ["Nothing in particular", "Attributing spend to projects/teams", "Free resources for tagged teams", "Faster deployments"], 1, "Visibility."),
    q(D, "Fixed-price contracts put cost risk mainly on?", ["Mainly the buyer", "The vendor (seller)", "Nobody at all", "The regulators"], 1, "Seller risk."),
    q(D, "Fixed-price contracts work best when?", ["Scope is unclear", "Scope is well-defined", "Always", "Never"], 1, "Clear scope."),
    q(D, "Time & materials contracts put cost risk mainly on?", ["The vendor", "The buyer", "Nobody", "Insurers"], 1, "Buyer risk."),
    q(D, "T&M contracts suit?", ["Fixed, well-defined scope", "Evolving or uncertain scope", "Hardware purchases", "Nothing in particular"], 1, "Flexibility."),
    q(D, "Cost-reimbursable contracts pay?", ["A fixed sum agreed upfront", "Actual costs plus a fee", "Nothing until delivery", "Hourly rates only, no costs"], 1, "Cost-plus."),
    q(D, "A Statement of Work (SOW) defines?", ["Salaries for each of the vendor's staff", "Deliverables, acceptance, milestones, payment terms", "The coding style the vendor's team will follow", "Hiring plans for the vendor's delivery team"], 1, "Contract scope."),
    q(D, "Scope changes with a vendor should be handled via?", ["Verbal agreement", "Formal change orders", "Ignoring", "Email only"], 1, "Contractual control."),
    q(D, "Before approving a vendor payment, verify?", ["Nothing — just pay it on time", "Deliverables meet acceptance criteria", "The vendor contact's mood", "The invoice's formatting"], 1, "Acceptance."),
    q(D, "SLAs with vendors define?", ["Salaries for the vendor's staff", "Expected service levels and remedies", "The budget for the contract", "Holiday cover for the vendor"], 1, "Service levels."),
    q(D, "Regular vendor performance reviews help?", ["Nothing in particular", "Catch issues early; keep quality up", "Increase the vendor's costs", "Delay the delivery"], 1, "Oversight."),
    q(D, "A capped T&M (not-to-exceed) contract limits?", ["The scope of the work", "The buyer's maximum cost", "The vendor's day rates", "The quality of the work"], 1, "Cost cap."),
  ],
};
