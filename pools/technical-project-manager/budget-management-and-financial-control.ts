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
    q(A, "Bottom-up budgeting starts from?", ["A guess", "The WBS — estimating costs of each work package", "Last year's total", "Revenue"], 1, "Detailed."),
    q(A, "Typical project cost categories?", ["Only salaries", "Labour, infrastructure/cloud, licences, vendors, hardware, travel, training", "Only cloud", "Only vendors"], 1, "Categories."),
    q(A, "A contingency reserve covers?", ["Unknown unknowns", "Identified risks (known unknowns)", "Profit", "Salaries"], 1, "Risk-based."),
    q(A, "A management reserve covers?", ["Identified risks", "Unknown unknowns, controlled by management", "Bonuses", "Overtime"], 1, "Unforeseen."),
    q(A, "The cost baseline includes?", ["Management reserve", "The approved time-phased budget including contingency, excluding management reserve", "Only labour", "Revenue"], 1, "Baseline."),
    q(A, "CapEx is?", ["Daily operating costs", "Capital expenditure on long-lived assets", "Salaries only", "Tax"], 1, "Capital."),
    q(A, "OpEx is?", ["Buying assets", "Ongoing operating expenses like subscriptions", "Equity", "Reserves"], 1, "Operating."),
    q(A, "Cloud subscription costs are usually?", ["CapEx", "OpEx", "Equity", "Reserve"], 1, "Operating."),
    q(A, "Labour cost estimate formula?", ["People only", "People × rate × time", "Hours ÷ people", "Salary × 2 always"], 1, "Labour."),
    q(A, "Budget at Completion (BAC) is?", ["Actual cost", "The total approved budget for the work", "Forecast", "Variance"], 1, "Total budget."),
    q(A, "Who usually controls the contingency reserve?", ["Finance only", "The project manager (within policy)", "Vendors", "Nobody"], 1, "PM-managed."),
    q(B, "Planned Value (PV) is?", ["Actual spend", "Budgeted cost of work scheduled to date", "Work completed", "Forecast"], 1, "Plan."),
    q(B, "Earned Value (EV) is?", ["Money spent", "Budgeted cost of work actually completed", "Planned work", "Revenue"], 1, "Progress in money."),
    q(B, "Actual Cost (AC) is?", ["Planned spend", "What has actually been spent", "Budget", "Value"], 1, "Spend."),
    q(B, "Cost Variance formula?", ["PV − AC", "EV − AC", "AC − EV", "EV − PV"], 1, "CV."),
    q(B, "Schedule Variance formula?", ["EV − AC", "EV − PV", "PV − EV", "AC − PV"], 1, "SV."),
    q(B, "CPI formula?", ["AC / EV", "EV / AC", "PV / EV", "EV / PV"], 1, "Cost efficiency."),
    q(B, "SPI formula?", ["EV / AC", "EV / PV", "PV / EV", "AC / PV"], 1, "Schedule efficiency."),
    q(B, "EV $80k, AC $100k. CV?", ["+$20k", "−$20k", "$180k", "$0"], 1, "80 − 100."),
    q(B, "Negative CV means?", ["Under budget", "Over budget", "Ahead of schedule", "Behind schedule"], 1, "Spent more than earned."),
    q(B, "EV $90k, PV $100k. SV?", ["+$10k", "−$10k", "$190k", "$0"], 1, "Behind schedule."),
    q(B, "CPI of 0.8 means?", ["Under budget", "Getting $0.80 of value per $1 spent — over budget", "On budget", "Ahead of schedule"], 1, "Inefficient."),
    q(B, "SPI of 1.2 means?", ["Behind", "Ahead of schedule", "Over budget", "On schedule"], 1, "Faster than planned."),
    q(B, "EAC formula assuming current cost performance continues?", ["BAC × CPI", "BAC / CPI", "AC + BAC", "BAC − CV"], 1, "Typical EAC."),
    q(B, "BAC $200k, CPI 0.8. EAC?", ["$160k", "$250k", "$200k", "$240k"], 1, "200 / 0.8."),
    q(B, "EV $50k, AC $40k. CPI?", ["0.8", "1.25", "1.0", "0.5"], 1, "50 / 40."),
    q(B, "Variance at Completion (VAC) formula?", ["EAC − BAC", "BAC − EAC", "AC − EV", "PV − EV"], 1, "Forecast variance."),
    q(B, "Estimate to Complete (ETC) is?", ["BAC", "EAC − AC", "AC − EV", "PV"], 1, "Remaining cost."),
    q(B, "CPI above 1 and SPI below 1 means?", ["Over budget, ahead", "Under budget but behind schedule", "On track", "Over budget and behind"], 1, "Mixed."),
    q(C, "Burn rate is?", ["Velocity", "Spend per period", "Revenue", "Profit"], 1, "Spend speed."),
    q(C, "Budget $120k, burn rate $20k/month. Months of runway?", ["4", "6", "10", "12"], 1, "120 / 20."),
    q(C, "How often should actuals be tracked?", ["At the end", "Regularly — monthly, or more often for cloud spend", "Never", "Annually"], 1, "Cadence."),
    q(C, "A financial status report should include?", ["Only totals", "Variances, causes, forecasts and corrective actions", "Salaries", "Code"], 1, "Actionable."),
    q(C, "FinOps practices include?", ["Ignoring cloud costs", "Tagging, budgets and alerts, rightsizing, reserved instances", "Buying servers", "Overprovisioning"], 1, "Cloud cost control."),
    q(C, "Cloud costs are 40% over forecast. First step?", ["Ignore", "Analyse by service/tag to find causes, then act", "Delete resources randomly", "Hide it"], 1, "Diagnose."),
    q(C, "Reserved instances / savings plans reduce cost by?", ["Using more", "Committing to usage in exchange for discounts", "Removing tags", "Paying later"], 1, "Commitment discounts."),
    q(C, "Rightsizing means?", ["Bigger servers", "Matching resource sizes to actual usage", "Deleting backups", "Adding regions"], 1, "Efficiency."),
    q(C, "Forecasting costs helps?", ["Nothing", "Avoid surprises and adjust early", "Increase budget automatically", "Avoid tracking"], 1, "Foresight."),
    q(C, "Cost tagging enables?", ["Nothing", "Attributing spend to projects/teams", "Free resources", "Faster deploys"], 1, "Visibility."),
    q(D, "Fixed-price contracts put cost risk mainly on?", ["The buyer", "The vendor (seller)", "Nobody", "Regulators"], 1, "Seller risk."),
    q(D, "Fixed-price contracts work best when?", ["Scope is unclear", "Scope is well-defined", "Always", "Never"], 1, "Clear scope."),
    q(D, "Time & materials contracts put cost risk mainly on?", ["The vendor", "The buyer", "Nobody", "Insurers"], 1, "Buyer risk."),
    q(D, "T&M contracts suit?", ["Fixed scope", "Evolving or uncertain scope", "Hardware purchases", "Nothing"], 1, "Flexibility."),
    q(D, "Cost-reimbursable contracts pay?", ["A fixed sum", "Actual costs plus a fee", "Nothing", "Hourly only"], 1, "Cost-plus."),
    q(D, "A Statement of Work (SOW) defines?", ["Salaries", "Deliverables, acceptance criteria, milestones and payment terms", "Code style", "Hiring"], 1, "Contract scope."),
    q(D, "Scope changes with a vendor should be handled via?", ["Verbal agreement", "Formal change orders", "Ignoring", "Email only"], 1, "Contractual control."),
    q(D, "Before approving a vendor payment, verify?", ["Nothing", "Deliverables meet acceptance criteria", "Vendor's mood", "Invoice font"], 1, "Acceptance."),
    q(D, "SLAs with vendors define?", ["Salaries", "Expected service levels and remedies", "Budgets", "Holidays"], 1, "Service levels."),
    q(D, "Regular vendor performance reviews help?", ["Nothing", "Catch issues early and maintain quality", "Increase cost", "Delay"], 1, "Oversight."),
    q(D, "A capped T&M (not-to-exceed) contract limits?", ["Scope", "The buyer's maximum cost", "Vendor rates", "Quality"], 1, "Cost cap."),
  ],
};
