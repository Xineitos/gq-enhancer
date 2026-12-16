import type { Lesson } from "../types";

// Technical Project Manager — Requirements & Process Modeling, Project Planning & Estimation
export const tpmPlanningLessons: Lesson[] = [
  {
    slug: "requirements-definition-and-clarification",
    title: "Requirements Definition & Clarification",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Most failed projects don't fail on technology — they fail because the team built something other than what was needed. Use case 1: An engineering team spends a sprint on a CSV export, only to learn the finance team wanted a live dashboard. Use case 2: Two stakeholders give conflicting requirements and the TPM must surface and resolve the conflict before work starts. Use case 3: A story is 'done' but QA and the PO disagree because acceptance criteria were vague. The GQ checks elicitation techniques, how to write user stories and acceptance criteria, and how to validate requirements.",
      },
      {
        heading: "Types of Requirements",
        content:
          "Business requirements state the goal (e.g. reduce checkout abandonment by 10%). Stakeholder/user requirements describe what users need to do. Functional requirements describe system behaviour (the system shall send a reset link). Non-functional requirements describe qualities: performance, security, availability, scalability, accessibility, compliance. Constraints limit the solution (must run on AWS, must launch before Q3). Assumptions are things believed true but unverified — record them, because wrong assumptions become risks.",
      },
      {
        heading: "Elicitation Techniques",
        content:
          "Interviews (one-on-one, deep context), workshops (many stakeholders aligning together, e.g. JAD sessions), observation/job shadowing (see how work is really done), surveys (many people, quick input), document analysis (existing specs, regulations, support tickets), prototyping and wireframes (react to something concrete), and brainstorming. Combine techniques: interviews reveal individual needs, workshops resolve conflicts, prototypes expose misunderstandings early. Always ask 'why?' to get from a requested solution to the underlying problem.",
      },
      {
        heading: "User Stories and Acceptance Criteria",
        content:
          "A user story captures a need from the user's perspective: 'As a <role>, I want <capability>, so that <benefit>.' Good stories follow INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable. Acceptance criteria define when the story is done, often as Given/When/Then scenarios or a checklist. They should be specific and testable — 'fast' is not testable (nobody can prove it passed, so QA and the PO end up arguing); 'search results return within 2 seconds for 95% of requests' is. The Definition of Done applies to all stories (code reviewed, tested, documented), while acceptance criteria are specific to one story.",
      },
      {
        heading: "Clarifying and Validating Requirements",
        content:
          "Clarify ambiguity by asking open questions, restating requirements back to stakeholders, using concrete examples, and defining terms in a glossary. Resolve conflicts by tracing each requirement to business value and escalating to the decision-maker when needed. Validate through reviews and walkthroughs, prototypes, and sign-off. Prioritise with techniques such as MoSCoW (Must, Should, Could, Won't this time), value vs effort, or Kano. Maintain traceability from business goals to requirements to tests so changes can be assessed.",
      },
      {
        heading: "Common Pitfalls",
        content:
          "Gold-plating (adding unrequested features) spends time and budget on work nobody asked for — and every extra feature must be tested and maintained. Solution-first requirements ('add a button') without the problem can be built perfectly and still leave the real need unsolved. Non-functional requirements discovered late force costly redesign (a system built for 100 users rarely stretches to 10,000 without rework). Unidentified stakeholders (e.g. legal or security) surface late and can block a launch. Treating requirements as fixed when they should be refined iteratively means building to an outdated spec. In Agile, requirements evolve through backlog refinement, but each sprint's stories still need clear acceptance criteria before work starts (a Definition of Ready) — otherwise the team discovers mid-sprint that nobody knows what 'done' looks like, and the story stalls.",
      },
    ],
  },
  {
    slug: "scope-control-and-change-management",
    title: "Scope Control & Change Management",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Scope is what the project will and won't deliver, and uncontrolled scope is one of the top reasons projects run late and over budget. Use case 1: 'Just one more small feature' added weekly turns a 3-month project into 6. Use case 2: A VP requests a change mid-sprint — the TPM shows its impact on timeline and cost so leadership can make an informed trade-off. Use case 3: A contract dispute arises over whether a feature was in scope — a clear scope statement settles it. The GQ checks scope definition, scope creep and formal change control.",
      },
      {
        heading: "Defining Scope",
        content:
          "A scope statement describes the deliverables, objectives, boundaries (in scope and explicitly out of scope), acceptance criteria, constraints and assumptions. A Work Breakdown Structure (WBS) decomposes deliverables into smaller work packages until they can be estimated and assigned — the 100% rule says the WBS includes all the work and only the work (work left out never gets estimated or budgeted; work added in is unapproved scope). The scope baseline = approved scope statement + WBS + WBS dictionary; it is the reference every later change is measured against.",
      },
      {
        heading: "Scope Creep and Gold-Plating",
        content:
          "Scope creep is uncontrolled growth in scope without adjustments to time, cost or resources — usually many small, unapproved additions. Gold-plating is when the team adds features nobody asked for. Both consume budget and add risk. Prevent them with a clear baseline, a visible backlog, a change process, and the discipline to say 'yes, and here is the impact' instead of a silent yes — a silent yes still costs time, so the date slips later and nobody ever agreed to the trade-off.",
      },
      {
        heading: "Formal Change Control",
        content:
          "A change control process: 1. Submit a change request (what, why, who). 2. Analyse impact on scope, schedule, cost, quality, risk and resources. 3. Decide — a Change Control Board (CCB) or designated owner approves, rejects or defers. 4. Update baselines and plans if approved. 5. Communicate the decision to stakeholders. 6. Track implementation. A change log records every request and its outcome, so later disputes ('who approved this?') can be settled from the record. Emergency changes may use an expedited path but still get documented afterwards — otherwise the baseline no longer matches what was actually built.",
      },
      {
        heading: "Balancing Stakeholder Requests",
        content:
          "Use the triple constraint (scope, time, cost — with quality in the middle): if scope grows, something else must give. Offer options: swap the new item for a lower-priority one, extend the date, add resources, or defer to a later phase. Tie requests back to business objectives and priorities. In Agile, the product owner manages scope through backlog prioritisation — the sprint scope is protected once committed, and new requests go to the backlog — changing it mid-sprint breaks the team's focus and makes the sprint goal (and the velocity used for forecasts) unreliable.",
      },
    ],
  },
  {
    slug: "estimation-techniques-and-uncertainty",
    title: "Estimation Techniques & Uncertainty",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every roadmap, budget and launch date rests on estimates, and every estimate is uncertain. Use case 1: Leadership asks 'when will it ship?' — a range with a confidence level is honest; a single date is a guess. Use case 2: The team uses story points and velocity to forecast how many sprints a backlog will take. Use case 3: A three-point estimate exposes that one task's pessimistic case is 4× its likely case — a risk to plan for. The GQ checks story points, t-shirt sizing, three-point/PERT and how to handle uncertainty.",
      },
      {
        heading: "Relative Estimation",
        content:
          "Story points measure relative size — effort, complexity and uncertainty combined — not hours. People judge 'this is about twice that one' more consistently than they guess hours, and velocity converts points into time later. Teams often use a modified Fibonacci scale (1, 2, 3, 5, 8, 13, 21) because larger items are inherently less precise — the widening gaps stop pointless debates such as 14 vs 15. Planning Poker: each person reveals a card simultaneously, outliers explain their reasoning, and the team re-votes; this avoids anchoring (once someone says a number aloud, everyone's estimate drifts toward it). T-shirt sizing (XS, S, M, L, XL) is fast and good for early, high-level roadmap estimates. Affinity estimation sorts many items into size buckets quickly.",
      },
      {
        heading: "Velocity and Forecasting",
        content:
          "Velocity is the number of story points a team completes per sprint, averaged over several sprints. Forecast = remaining backlog points ÷ average velocity. Velocity is team-specific — never compare velocities between teams or use it as a performance metric, or teams will inflate points. Use a range (e.g. lowest and highest recent velocity) to forecast a date range.",
        code: `Backlog: 120 points   Velocity last 3 sprints: 18, 22, 20 (avg 20)
Forecast: 120 / 20 = 6 sprints (range 120/22 ≈ 5.5 to 120/18 ≈ 6.7 sprints)`,
      },
      {
        heading: "Three-Point Estimation and PERT",
        content:
          "Ask for optimistic (O), most likely (M) and pessimistic (P) estimates. Triangular average = (O + M + P) / 3. PERT (beta) weighted average = (O + 4M + P) / 6, with standard deviation ≈ (P − O) / 6 — it weights the most likely case heavily, but a long pessimistic tail still pulls the estimate up, which a single 'most likely' figure would hide. The spread between O and P shows uncertainty; a wide spread signals risk that needs investigation or buffer.",
        code: `O = 4 days, M = 6 days, P = 14 days
PERT = (4 + 4×6 + 14) / 6 = 42 / 6 = 7 days   (above M because P is far out)
SD   = (14 − 4) / 6 ≈ 1.7 days`,
      },
      {
        heading: "Other Techniques",
        content:
          "Analogous (top-down) estimation uses actuals from similar past projects — quick but less accurate, because no two projects are truly alike. Parametric estimation uses a unit rate (e.g. 2 days per API endpoint × 15 endpoints = 30 days). Bottom-up estimation sums detailed task estimates from the WBS — accurate but time-consuming, because the work must already be broken down in detail. Expert judgement draws on experienced people; Wideband Delphi structures it with anonymous rounds. #NoEstimates approaches forecast from throughput (items per week) instead of sizing.",
      },
      {
        heading: "Handling Uncertainty",
        content:
          "The cone of uncertainty says early estimates can be off by 4× either way, narrowing as work progresses — so re-estimate as you learn. Communicate ranges and confidence ('80% confident between 6 and 8 weeks'), not single dates. Use spikes (time-boxed research) to reduce unknowns before committing. Add contingency buffers based on risk, not padding on every task (padding gets consumed — Parkinson's Law: work expands to fill the time available, so every padded task finishes 'just in time' and the extra time is lost). Track estimate accuracy to improve over time, and never let estimates be negotiated down without changing scope — the work doesn't shrink because the number did, so a lower estimate is just a missed date waiting to happen.",
      },
    ],
  },
  {
    slug: "capacity-planning-and-resource-allocation",
    title: "Capacity Planning & Resource Allocation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Commitments that ignore real capacity are promises the team can't keep. Use case 1: A sprint is planned at 100% of everyone's hours — then holidays, on-call and meetings make it 60%. Use case 2: Two projects both need the only database expert in the same month; the TPM must sequence or find alternatives. Use case 3: Leadership wants to add a third initiative and asks what it would displace. The GQ checks capacity calculation, velocity-based planning, focus factor and allocating across competing priorities.",
      },
      {
        heading: "Calculating Capacity",
        content:
          "Capacity = available people × available days × productive hours per day. Subtract holidays, PTO, training, on-call/support rotations and recurring meetings. Apply a focus factor (often 60–80%) for interruptions, context switching and unplanned work. For Agile teams, capacity can also be expressed in story points using recent velocity adjusted for availability in the coming sprint.",
        code: `Team: 5 engineers × 10 sprint days × 6 productive hours = 300 hours
Minus PTO (2 people × 2 days × 6h = 24h) and on-call (30h)  → 246 hours
Focus factor 75%                                            → ~185 plannable hours`,
      },
      {
        heading: "Resource Allocation",
        content:
          "Allocate based on priority, skills and availability. A RACI or skills matrix shows who can do what. Watch for single points of failure (one person who knows a system — if they are ill or leave, that work stops) and plan knowledge transfer. Avoid over-allocating people across many projects — context switching can cost 20%+ of productive time per extra concurrent project. Resource levelling shifts tasks to resolve over-allocation (may extend the schedule); resource smoothing adjusts within float so the end date doesn't move.",
      },
      {
        heading: "Competing Priorities",
        content:
          "When demand exceeds capacity, make trade-offs explicit: rank initiatives by business value, cost of delay and strategic fit, and show leadership what is funded and what isn't. Use a portfolio view — all work competing for the same people in one place. Keep slack for unplanned work (production incidents, urgent bugs) rather than planning to 100%; teams at full utilisation have exploding wait times — with no spare capacity, every new urgent item queues behind everything already planned, and queues grow sharply (not gradually) as utilisation nears 100%.",
      },
      {
        heading: "Sustainable Pace",
        content:
          "Chronic overtime reduces quality and increases attrition — a short crunch may be necessary, but it's not a plan. Track planned vs actual capacity and adjust. Protect time for tech debt and learning (e.g. 15–20% of capacity) — if it's always the first thing cut, debt piles up and every future feature gets slower. Revisit allocation when priorities shift. Burnout signals — missed commitments, rising defects, disengagement — are capacity problems, not motivation problems: the fix is less load, and pep talks or pressure make them worse.",
      },
    ],
  },
  {
    slug: "project-scheduling-and-critical-path",
    title: "Project Scheduling & Critical Path",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "The schedule tells you which tasks can slip without moving the launch and which can't. Use case 1: A delayed design review seems minor, but it's on the critical path — the launch moves by the same amount. Use case 2: Adding engineers to the frontend won't help because the bottleneck is backend API work on the critical path. Use case 3: A deadline is fixed, so the TPM fast-tracks or crashes tasks to compress the schedule. The GQ checks dependencies, critical path, float and compression techniques.",
      },
      {
        heading: "Building a Schedule",
        content:
          "Start from the WBS: define activities, sequence them with dependencies, estimate durations, and assign resources. Dependency types: Finish-to-Start (most common — B starts after A finishes), Start-to-Start, Finish-to-Finish and Start-to-Finish (rare). Lead accelerates a successor (start 2 days before the predecessor finishes); lag delays it (wait 3 days for concrete to cure). Milestones are zero-duration checkpoints. Visualise with a Gantt chart or a network diagram.",
      },
      {
        heading: "The Critical Path",
        content:
          "The critical path is the longest path of dependent activities through the network; it determines the shortest possible project duration. Any delay on a critical-path activity delays the project. Find it by computing early start/finish in a forward pass and late start/finish in a backward pass; activities with zero total float are critical. A project can have more than one critical path, and the critical path can change as work progresses.",
        code: `A (3d) → B (5d) → D (2d)        Path A-B-D = 10 days  ← critical
A (3d) → C (2d) → D (2d)        Path A-C-D =  7 days
C has 3 days of float: it can slip 3 days without delaying the project.`,
      },
      {
        heading: "Float (Slack)",
        content:
          "Total float = late start − early start (or late finish − early finish): how long an activity can slip without delaying the project end. Free float: how long it can slip without delaying the next activity. Critical activities have zero total float. Negative float means the schedule already misses its deadline. Use float to schedule non-critical work flexibly and to level resources.",
      },
      {
        heading: "Compressing the Schedule",
        content:
          "Fast-tracking runs activities in parallel that were planned in sequence — no extra cost but more risk and rework, because the later activity starts on inputs that may still change. Crashing adds resources to critical-path activities to shorten them — costs more, and only works when work can be divided (Brooks's Law: adding people to a late software project can make it later, because newcomers need ramp-up time from the existing team and every extra person adds communication overhead). Other options: reduce scope, or change the approach. Only compressing critical-path activities shortens the project — shortening a non-critical task just gives it more float.",
      },
      {
        heading: "Parallel Work Streams and Adjusting",
        content:
          "Run independent streams in parallel with clear interfaces (e.g. API contracts agreed early so frontend and backend can work simultaneously). Re-baseline only with approval after major changes — quietly moving the baseline hides slips, so nobody can see how far the plan has drifted. Track progress against the baseline weekly, update forecasts, and communicate slips early with options (early, there are still options; late, there are only excuses). Critical chain project management adds shared buffers at the end of chains rather than padding every task, because padding on each task tends to get used up whether it's needed or not, while a shared buffer is spent only where delays actually happen.",
      },
    ],
  },
  {
    slug: "risk-identification-and-mitigation",
    title: "Risk Identification & Mitigation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Risk management is how a TPM turns surprises into planned responses. Use case 1: A third-party API is flagged early as a risk; the team builds a mock and a fallback, so when the vendor slips, the launch doesn't. Use case 2: A key engineer may leave — knowledge sharing is scheduled before it happens. Use case 3: Leadership asks 'what could stop us?' and a risk register gives a crisp, prioritised answer. The GQ checks identification techniques, likelihood × impact assessment, response strategies and monitoring.",
      },
      {
        heading: "Identifying Risks",
        content:
          "Techniques: brainstorming with the team, pre-mortems ('imagine the project failed — why?'), checklists from past projects, assumption analysis, SWOT, expert interviews, and reviewing dependencies. Write risks in a cause–event–effect format: 'Because the vendor's API is still in beta, it may change before launch, causing integration rework.' Naming the cause and effect shows what to act on — a vague risk like 'vendor' can't be mitigated. Categories include technical, organisational, external (vendors, regulation) and project management risks.",
      },
      {
        heading: "Assessing Risks",
        content:
          "Qualitative assessment rates likelihood and impact (e.g. 1–5) and plots them on a probability–impact matrix; risk score = likelihood × impact. Quantitative assessment puts numbers on it: Expected Monetary Value (EMV) = probability × impact cost; Monte Carlo simulation models schedule outcomes. Prioritise the high-score risks for active management and keep low ones on a watch list.",
        code: `Risk: vendor API delay    Probability 30%   Impact $50,000
EMV = 0.30 × 50,000 = $15,000  → helps size the contingency reserve`,
      },
      {
        heading: "Response Strategies",
        content:
          "For threats: Avoid (change the plan to eliminate the risk — e.g. use a proven library instead of a beta one), Mitigate (reduce likelihood or impact — prototypes, extra testing, redundancy), Transfer (shift impact to a third party — insurance, fixed-price contracts, SLAs with penalties), Accept (acknowledge it; active acceptance sets aside a contingency reserve, passive does nothing), and Escalate (outside the project's authority). For opportunities: Exploit, Enhance, Share, Accept, and Escalate (when the opportunity is outside the project's authority). Contingency plans define what to do if the risk occurs; triggers define when to act.",
      },
      {
        heading: "Monitoring and Communicating",
        content:
          "Maintain a risk register: ID, description, owner, likelihood, impact, score, response, trigger, status. Every risk needs an owner — an unowned risk gets no action, because everyone assumes someone else is watching it. Review it regularly (e.g. weekly), retire risks that have passed, and add new ones. Report top risks to stakeholders with trends and asks. Distinguish risks (may happen) from issues (happening now) — when a risk materialises, it moves to the issue log. Residual risk remains after responses; secondary risks are created by the responses themselves.",
      },
    ],
  },
  {
    slug: "dependency-coordination-and-sequencing",
    title: "Dependency Coordination & Sequencing",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "In large organisations, most delays come from waiting on someone else. Use case 1: A mobile release depends on a backend API owned by another team whose roadmap doesn't prioritise it — the TPM negotiates a date and a contract. Use case 2: Three teams must deploy in a specific order for a database migration; a sequencing plan and runbook prevent an outage. Use case 3: A dependency board shows a blocked chain early enough to re-plan. The GQ checks mapping dependencies, coordinating handoffs and sequencing interdependent work.",
      },
      {
        heading: "Types of Dependencies",
        content:
          "Internal dependencies are within your team or project; external ones involve other teams, vendors or regulators. Mandatory (hard logic) dependencies are inherent — you can't test code before it's written. Discretionary (soft logic) dependencies are chosen by preference or best practice and can be changed to compress schedules. Technical dependencies (service A needs API B), resource dependencies (same expert needed by two tasks), and knowledge dependencies (a decision or spec must exist first).",
      },
      {
        heading: "Mapping Dependencies",
        content:
          "Make dependencies visible: dependency matrices, network diagrams, program boards (e.g. SAFe PI planning boards with strings between team features), and tags/links in Jira. For each dependency record the provider, consumer, what's needed, by when, and status. Identify dependencies early — in planning, not when someone is blocked, because by then the providing team has already committed its time elsewhere and you wait in their queue. Look for chains (one slip ripples down every link) and circular dependencies (A waits for B while B waits for A, so neither can start) that need breaking.",
      },
      {
        heading: "Coordinating Handoffs",
        content:
          "Agree on explicit contracts: interface specs (API schemas), acceptance criteria for the deliverable, and dates. Use mocks, stubs and feature flags so consumers can progress before providers finish. Hold regular cross-team syncs (Scrum of Scrums) focused on blockers and upcoming handoffs. Escalate early when a dependency is at risk, with options rather than complaints. Confirm handoffs are complete — 'done' means the consumer can actually use it.",
      },
      {
        heading: "Sequencing Interdependent Work",
        content:
          "Order work so the riskiest and most depended-upon pieces come first (build the API contract before the UI polish) — surprises then surface while there's still time to react, and other teams are unblocked sooner. Decouple where possible to reduce dependencies — vertical slices, team topologies aligned to products, and platform self-service. For coordinated releases, create a cutover plan or runbook with ordered steps, owners, go/no-go checkpoints and rollback steps. Minimise the number of dependencies on the critical path — each one is a chance for another team's slip to move your launch date.",
      },
    ],
  },
];
