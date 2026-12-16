import type { Lesson } from "../types";

// Technical Project Manager — Organisational Strategy & Stakeholder Management, Process Improvement & Change Management
export const tpmOrgLessons: Lesson[] = [
  {
    slug: "organizational-structure-and-design",
    title: "Organizational Structure & Design",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Who reports to whom decides how fast decisions get made and who a TPM has to persuade. Use case 1: In a matrix organisation, an engineer reports to an engineering manager but works on your project — you need influence, not authority. Use case 2: Two teams own pieces of the same customer journey and hand-offs keep breaking — Conway's Law explains why. Use case 3: A reorg is announced and the TPM must re-map stakeholders and decision rights. The GQ checks structure types, matrix organisations and working across functions.",
      },
      {
        heading: "Structure Types",
        content:
          "Functional: grouped by discipline (engineering, marketing); deep expertise, but cross-functional work is slow (every hand-off crosses into another manager's priorities) and project managers have little authority. Projectized: teams organised around projects; the PM has high authority, but resources may sit idle between projects. Matrix: people report to both a functional manager and a project/product leader. Divisional: organised by product, region or customer segment. Flat/networked: few management layers, fast but can blur accountability. Product-aligned teams (e.g. Spotify-style squads and tribes) are common in tech.",
      },
      {
        heading: "Matrix Organisations",
        content:
          "Weak matrix: the functional manager holds most power; the PM is a coordinator. Balanced matrix: power is shared. Strong matrix: the project manager has more authority over resources and priorities. Dual reporting causes conflicts over priorities and time — resolve them by agreeing allocation and decision rights upfront with functional managers, escalating systematically, and keeping both bosses informed.",
      },
      {
        heading: "Conway's Law and Team Design",
        content:
          "Conway's Law: systems mirror the communication structures of the organisations that build them. In Eric Raymond's version: if you have four groups working on a compiler, you'll get a four-pass compiler. The Inverse Conway Manoeuvre shapes team structure to produce the desired architecture. Team Topologies describes stream-aligned teams (deliver end-to-end value), platform teams (internal services), enabling teams (coach and upskill) and complicated-subsystem teams (deep specialisms), plus interaction modes: collaboration, X-as-a-service and facilitating.",
      },
      {
        heading: "Working Across Functions",
        content:
          "TPMs often lead without formal authority. Build influence through credibility (knowing the details), relationships, shared goals, and making others successful. Clarify decision rights with RACI (Responsible, Accountable, Consulted, Informed) or DACI (Driver, Approver, Contributors, Informed) — exactly one Accountable/Approver per decision: with two, each waits for (or overrules) the other; with none, nothing gets decided. Understand informal networks — who actually influences decisions — not just the org chart.",
      },
    ],
  },
  {
    slug: "strategic-planning-and-goal-setting",
    title: "Strategic Planning & Goal Setting",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Projects get funded and protected when they clearly advance strategy, and they get cut when nobody can explain why they matter. Use case 1: A TPM links a platform migration to the company OKR on reliability, securing executive support. Use case 2: During planning, the TPM pushes back on a project that delivers output but no measurable outcome. Use case 3: Mid-year priorities shift, and the roadmap must be re-aligned. The GQ checks connecting projects to goals, OKRs, strategic frameworks and measuring outcomes.",
      },
      {
        heading: "From Vision to Execution",
        content:
          "Mission states why the organisation exists; vision describes the future it aims for; strategy is the set of choices about where to play and how to win; objectives and initiatives turn strategy into work. A strategy cascade connects company goals → department goals → team roadmaps → projects. Every project should answer: which objective does this serve, and how will we know it worked?",
      },
      {
        heading: "OKRs and KPIs",
        content:
          "OKRs: an Objective (qualitative, ambitious) with 2–5 Key Results (measurable outcomes, not tasks). 'Launch the new search' is a task; 'Increase search-to-purchase conversion from 12% to 15%' is a key result. OKRs are often set quarterly; stretch OKRs aim for ~70% achievement — if a team always hits 100%, its goals weren't ambitious enough. KPIs (Key Performance Indicators) are ongoing health metrics (uptime, NPS, revenue). Distinguish leading indicators (predictive, e.g. trial signups) from lagging indicators (results, e.g. revenue): by the time a lagging indicator moves it's too late to change the result, so leading ones are what you can act on.",
      },
      {
        heading: "Strategic Analysis Tools",
        content:
          "SWOT (Strengths, Weaknesses, Opportunities, Threats) assesses position. PESTLE scans external factors (Political, Economic, Social, Technological, Legal, Environmental). The Balanced Scorecard tracks financial, customer, internal process and learning & growth perspectives. Portfolio prioritisation uses value vs effort, cost of delay, WSJF (Weighted Shortest Job First = cost of delay ÷ job size), or RICE (Reach × Impact × Confidence ÷ Effort).",
        code: `RICE = (Reach × Impact × Confidence) / Effort
Feature A: (5,000 × 2 × 0.8) / 4 = 2,000
Feature B: (1,000 × 3 × 1.0) / 2 = 1,500   → A scores higher`,
      },
      {
        heading: "Contributing to Strategic Planning",
        content:
          "TPMs contribute by bringing delivery realism (capacity, dependencies, risk) to planning, translating strategy into roadmaps with milestones, and making trade-offs visible. Benefits realisation tracks whether a project's promised outcomes actually materialise after launch. Revisit plans when assumptions change; strategy is a hypothesis to be tested, not a fixed contract.",
      },
    ],
  },
  {
    slug: "stakeholder-management-and-communication",
    title: "Stakeholder Management & Communication",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A technically perfect project can still fail if the wrong people are surprised. Use case 1: Legal learns about a data feature a week before launch and blocks it — they were never identified as a stakeholder. Use case 2: An engineering update full of jargon confuses executives, who start to doubt the project. Use case 3: A skeptical director becomes a supporter after early involvement. The GQ checks stakeholder identification and analysis, tailored communication, managing expectations and building influence.",
      },
      {
        heading: "Identifying and Analysing Stakeholders",
        content:
          "A stakeholder is anyone who affects or is affected by the project: sponsors, users, engineering teams, support, legal, security, finance, partners. Identify them early and keep a stakeholder register (name, role, interest, influence, attitude, communication needs). The power/interest grid: high power + high interest → manage closely; high power + low interest → keep satisfied; low power + high interest → keep informed; low power + low interest → monitor. Engagement levels range from unaware and resistant to neutral, supportive and leading.",
      },
      {
        heading: "Tailoring Communication",
        content:
          "Executives want outcomes, risks, decisions needed and the bottom line first (BLUF — bottom line up front). Engineers want technical detail and context. Customers want impact and timelines. A communication plan defines who gets what, in which format (status report, demo, dashboard, meeting), how often, and from whom. Use status (RAG — Red/Amber/Green) honestly: green with hidden problems ('watermelon status') destroys trust when it turns red overnight.",
      },
      {
        heading: "Managing Expectations",
        content:
          "Set expectations early and in writing: scope, timeline, what 'done' means and known risks. Communicate bad news early with context and options — surprises are worse than bad news. Under-promise and over-deliver is safer than the reverse — beating a promise builds trust, missing one spends it. Confirm understanding by summarising decisions and action items after meetings. Escalate in a structured way: issue, impact, options, recommendation, decision needed by when.",
      },
      {
        heading: "Building Influential Relationships",
        content:
          "Influence without authority comes from trust, credibility and reciprocity. Invest in relationships before you need them: regular one-on-ones with key stakeholders, understanding their goals and pressures, and helping them succeed. Use pre-wiring — talk to key stakeholders individually before big meetings so there are no surprises. Turn resisters into allies by involving them and addressing their concerns directly.",
      },
    ],
  },
  {
    slug: "critical-decision-making-under-pressure",
    title: "Critical Decision Making Under Pressure",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "TPMs constantly decide with incomplete information: ship or slip, roll back or push forward, escalate or handle it. Use case 1: A launch-day bug appears — the TPM uses pre-agreed go/no-go criteria instead of debating for hours. Use case 2: Two options are close and the team stalls — distinguishing reversible from irreversible decisions unblocks them. Use case 3: A major incident needs one clear decision-maker. The GQ checks decision frameworks, trade-offs, escalation and communicating decisions.",
      },
      {
        heading: "Decision Frameworks",
        content:
          "One-way vs two-way doors (Amazon): irreversible decisions deserve careful analysis; reversible ones should be made quickly. The OODA loop (Observe, Orient, Decide, Act) supports fast iteration. The Cynefin framework sorts situations into clear, complicated, complex and chaotic — in chaos, act first to stabilise, then sense and respond. Decision matrices score options against weighted criteria. RAPID/DACI clarify who recommends, agrees, decides and executes.",
        code: `Weighted decision matrix (score 1–5 × weight; 5 = best, so Risk 4 = low risk)
Criteria       Weight  Option A  Option B
Time to ship     0.4      4         2
Risk             0.3      2         4
Cost             0.3      3         3
Total                   3.1       2.9   → Option A`,
      },
      {
        heading: "Evaluating Trade-offs Under Uncertainty",
        content:
          "Define the decision and its deadline, identify options (always include 'do nothing' — it's the baseline every other option must beat), list criteria, gather just enough data, and assess risks and consequences. Use expected value thinking for uncertain outcomes. Beware biases: sunk cost fallacy (continuing because of past investment), anchoring, confirmation bias, groupthink and overconfidence. A pre-mortem exposes risks; a 'disagree and commit' norm prevents endless debate.",
      },
      {
        heading: "When to Escalate",
        content:
          "Escalate when a decision exceeds your authority, affects other teams or budgets significantly, involves legal/ethical/security risk, or when you're blocked and options are exhausted. Escalate early, not as a last resort, and bring the problem, impact, options and a recommendation. Escalation isn't failure — late escalation is, because by then the cheap options (moving a date, borrowing people) are gone. Define escalation paths and thresholds in advance.",
      },
      {
        heading: "Communicating Decisions",
        content:
          "State the decision, the reasoning, alternatives considered, who decided, and what happens next. Document it (decision log or Architecture Decision Record) so it isn't relitigated. Communicate to everyone affected, acknowledge concerns, and set a point to revisit if new information emerges. In incidents, a single incident commander makes calls while others execute and communicate — two people giving orders means conflicting fixes and lost minutes while the outage continues.",
      },
    ],
  },
  {
    slug: "budget-management-and-financial-control",
    title: "Budget Management & Financial Control",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Budgets turn plans into money, and leadership judges projects by whether they deliver value for that money. Use case 1: Cloud costs run 40% over forecast and the TPM must explain variance and a correction plan. Use case 2: Earned value shows the project is behind schedule and over budget at 50% complete. Use case 3: A vendor contract needs change orders as scope evolves. The GQ checks building budgets, tracking spend, forecasting, earned value and vendor management.",
      },
      {
        heading: "Building a Budget",
        content:
          "Estimate costs bottom-up from the WBS: labour (people × rates × time), infrastructure and cloud, licences and tools, vendors and contractors, hardware, travel and training. Add a contingency reserve for identified risks (managed by the PM) and a management reserve for unknown unknowns (controlled by management). The cost baseline is the approved, time-phased budget excluding management reserve. CapEx (capital expenditure, e.g. building a long-lived asset) vs OpEx (operating expenses, e.g. subscriptions) affects how costs are accounted: CapEx is spread over the asset's useful life, OpEx counts in full in the year it's spent — so the same project can look very different in this year's numbers, and often comes out of a different budget.",
      },
      {
        heading: "Earned Value Management",
        content:
          "Planned Value (PV) is the budgeted cost of work scheduled; Earned Value (EV) is the budgeted cost of work actually completed; Actual Cost (AC) is what was spent. Cost Variance CV = EV − AC (negative = over budget). Schedule Variance SV = EV − PV (negative = behind schedule). CPI = EV / AC and SPI = EV / PV (below 1.0 is bad: a CPI of 0.8 means each $1 spent delivers only 80 cents of planned work). Estimate at Completion EAC = BAC / CPI when current cost performance is expected to continue.",
        code: `BAC = $200k   PV = $100k   EV = $80k   AC = $100k
CV  = 80 − 100 = −$20k (over budget)     CPI = 80/100 = 0.8
SV  = 80 − 100 = −$20k (behind schedule) SPI = 80/100 = 0.8
EAC = 200 / 0.8 = $250k`,
      },
      {
        heading: "Tracking and Forecasting",
        content:
          "Track actuals against the baseline monthly (or more often for cloud spend), explain variances, and forecast the estimate at completion. Use burn rate (spend per period) to predict when money runs out. FinOps practices (tagging, budgets and alerts, rightsizing, reserved instances) keep cloud spend under control. Report financial status with variances, causes, forecasts and corrective actions — not just numbers.",
      },
      {
        heading: "Vendor Contracts",
        content:
          "Fixed-price contracts put cost risk on the vendor but need well-defined scope. Time & materials contracts are flexible but put cost risk on the buyer. Cost-reimbursable contracts pay costs plus a fee. Statements of Work (SOW) define deliverables, acceptance criteria, milestones and payment terms. Manage vendors with SLAs, regular reviews and change orders for scope changes; verify deliverables before approving payment — once you've paid, you've lost your main leverage to get defects fixed.",
      },
    ],
  },
  {
    slug: "process-improvement-and-optimization",
    title: "Process Improvement & Optimization",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Teams often work hard inside slow processes; fixing the process can deliver more than adding people. Use case 1: A value stream map shows a feature spends 2 days in development but 3 weeks waiting for reviews and approvals. Use case 2: Retrospectives keep raising the same complaint because no improvement experiment is ever owned. Use case 3: Deployment frequency doubles after automating a manual release checklist. The GQ checks analysing workflows, finding bottlenecks, improvement frameworks and measuring impact.",
      },
      {
        heading: "Analysing Workflows",
        content:
          "Map the current state before changing anything — otherwise you risk speeding up a step that wasn't the slow one: process maps, swimlane diagrams, and value stream mapping (VSM), which shows each step's process time and wait time. Flow efficiency = active work time ÷ total lead time — often below 15% in knowledge work, meaning most time is waiting. Gather data (cycle time, queue sizes, rework rates) and talk to the people doing the work (go to the gemba).",
      },
      {
        heading: "Finding Bottlenecks and Waste",
        content:
          "The Theory of Constraints: a system's throughput is limited by its bottleneck — improve the constraint, because improving elsewhere doesn't help. Five focusing steps: identify, exploit, subordinate, elevate, repeat. Lean's wastes in software: partially done work, extra features, relearning, handoffs, delays, task switching and defects. Root cause analysis: 5 Whys, fishbone (Ishikawa) diagrams, and Pareto analysis (80% of problems from 20% of causes).",
      },
      {
        heading: "Improvement Frameworks",
        content:
          "PDCA (Plan-Do-Check-Act) runs small experiments and standardises what works. Kaizen is continuous, incremental improvement by everyone. Six Sigma's DMAIC (Define, Measure, Analyse, Improve, Control) reduces variation and defects. Lean focuses on flow and eliminating waste. Kanban limits work in progress (WIP) to expose bottlenecks and improve flow — Little's Law: average cycle time = WIP ÷ throughput.",
        code: `Little's Law:  Cycle time = WIP / Throughput
WIP 30 items, throughput 10 items/week → average cycle time 3 weeks
Cut WIP to 15 → 1.5 weeks (at the same throughput)`,
      },
      {
        heading: "Measuring Impact",
        content:
          "Define a baseline and target before changing anything — without a 'before' number you can't show the change helped. Useful delivery metrics: DORA's four keys (deployment frequency, lead time for changes, change failure rate, time to restore service), cycle time, throughput and WIP. Run changes as experiments, measure results, and keep or revert. Beware Goodhart's Law — when a measure becomes a target, it ceases to be a good measure — so pair metrics (speed with quality) and focus on outcomes.",
      },
    ],
  },
  {
    slug: "quality-management-and-control",
    title: "Quality Management & Control",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Quality problems found late are the most expensive way to discover a schedule slip. Use case 1: A launch is delayed two weeks because testing was squeezed into the final sprint. Use case 2: Technical debt makes every new feature slower, and the TPM must make the case for paying it down. Use case 3: A quality gate in CI blocks a release with failing security scans. The GQ checks quality standards, testing strategy, code reviews, technical debt and ensuring deliverables meet requirements.",
      },
      {
        heading: "Quality Planning, Assurance and Control",
        content:
          "Quality planning defines standards and how they'll be met (quality criteria, Definition of Done, NFRs). Quality assurance (QA) is process-focused and preventive — reviews, standards, audits, CI practices that build quality in. Quality control (QC) is product-focused and detective — testing and inspecting deliverables to find defects. Cost of quality: prevention and appraisal costs (cost of conformance) are usually far lower than internal and external failure costs (cost of non-conformance).",
      },
      {
        heading: "Testing Strategy",
        content:
          "Follow the test pyramid: many unit tests, fewer integration tests, few end-to-end tests — unit tests are fast and point straight at the broken code, while end-to-end tests are slow, costly to maintain and fail for many reasons. Shift left: involve QA in requirements, automate tests in CI, and test early, because a defect caught in requirements or code review costs far less to fix than one found just before (or after) release. Include non-functional testing (performance, security, accessibility) and define entry/exit criteria for releases. Quality is the whole team's responsibility, not just QA's.",
      },
      {
        heading: "Code Reviews and Quality Gates",
        content:
          "Code reviews catch defects, spread knowledge and maintain standards; keep pull requests small and reviews timely, and focus on correctness, design and readability rather than style nits (automate those with linters and formatters). Quality gates in CI/CD — passing tests, coverage thresholds, static analysis, security scans — stop bad changes automatically. Definition of Done makes quality expectations explicit for every story.",
      },
      {
        heading: "Technical Debt",
        content:
          "Technical debt is the future cost of shortcuts — deliberate (we'll ship now and refactor) or accidental (we didn't know better). Like financial debt, it accrues 'interest' as slower delivery and more defects. Make it visible (a debt register, tagged backlog items), quantify impact where possible (time lost, incident rates), and reserve capacity to pay it down (e.g. 15–20% per sprint). Prioritise debt in areas that change frequently — that's where the 'interest' is paid every time someone touches the code; debt in code nobody changes costs little.",
      },
      {
        heading: "Quality Metrics",
        content:
          "Track defect escape rate, defect density, change failure rate, mean time to restore, test coverage (as a signal, not a goal — set a coverage target and people write tests that run code without checking its results), customer-reported issues and SLO compliance. Use control charts to see whether a process is stable, and root cause analysis on escaped defects to improve the process.",
      },
    ],
  },
  {
    slug: "change-management-and-adoption",
    title: "Change Management & Adoption",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A new system only delivers value if people actually use it. Use case 1: A new ticketing tool launches on time but teams keep using spreadsheets because nobody explained why or trained them. Use case 2: A migration from an old CRM needs a phased cutover with a rollback plan. Use case 3: Resistance from a powerful department threatens adoption, and the TPM must engage champions. The GQ checks change models, managing adoption, training and transitions from old to new.",
      },
      {
        heading: "Change Models",
        content:
          "Kotter's 8 steps: create urgency, build a guiding coalition, form a strategic vision, enlist a volunteer army, remove barriers, generate short-term wins, sustain acceleration, institute change. Prosci's ADKAR describes the individual's journey: Awareness of the need, Desire to participate, Knowledge of how, Ability to do it, Reinforcement to sustain it. Lewin's model: Unfreeze, Change, Refreeze. The Kübler-Ross change curve describes emotional reactions — shock, denial, frustration, then acceptance and integration.",
      },
      {
        heading: "Managing Resistance",
        content:
          "Resistance usually comes from fear of loss (status, competence, control), lack of understanding, or past bad experiences. Address it by explaining the why (not just the what), involving people early, listening to concerns, identifying change champions in each team, and showing quick wins. Leaders must visibly sponsor the change — people copy what leaders do, so a director who keeps using the old spreadsheet tells everyone the change is optional. Treat resistance as information about what's missing.",
      },
      {
        heading: "Training and Communication",
        content:
          "Run a stakeholder impact assessment: who is affected and how much. Plan communication in waves (announce, explain, prepare, launch, reinforce) through multiple channels. Train with role-based, hands-on sessions close to go-live (skills learned weeks earlier are forgotten by the time they're needed), plus documentation, FAQs, office hours and super-users. Measure adoption: usage rates, proficiency, support tickets, and feedback.",
      },
      {
        heading: "Transition Strategies",
        content:
          "Big-bang cutover switches everyone at once — simple, but risky: if it fails, everyone is affected at the same moment. Phased rollout moves groups or features in stages. Parallel running operates old and new systems together for a period — safer (you can compare results and fall back) but costly, because every transaction is entered and checked twice. Pilot launches start with a small group to learn first. Feature flags and canary releases do the same for software. Every cutover needs a plan with go/no-go criteria, data migration and validation, rollback steps, hypercare support after launch, and a decommission plan for the old system.",
      },
    ],
  },
];
