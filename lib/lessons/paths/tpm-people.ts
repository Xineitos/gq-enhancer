import type { Lesson } from "../types";

// Technical Project Manager — People Management & Leadership, Talent Management & HR
export const tpmPeopleLessons: Lesson[] = [
  {
    slug: "employee-onboarding-and-development",
    title: "Employee Onboarding & Development",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A new engineer can take months to become productive, and poor onboarding is a leading cause of early attrition. Use case 1: A structured 30-60-90 day plan gets a new hire shipping a small change in week one. Use case 2: A buddy system means newcomers ask questions freely instead of struggling silently. Use case 3: A mid-level engineer wants to grow into a tech lead — an individual development plan maps the path. The GQ checks onboarding structure, mentoring and development planning.",
      },
      {
        heading: "Preboarding and First Days",
        content:
          "Preboarding happens before day one: laptop and accounts ready, welcome message, first-week schedule. Day one should focus on people and context, not paperwork: meet the team, understand the mission, set up the dev environment (documented and scripted, so it takes hours rather than days of asking around). Aim for a 'first commit' or small win in the first days to build confidence. Assign an onboarding buddy (a peer, not the manager) for everyday questions — newcomers will ask a peer the 'obvious' questions they'd hesitate to ask the person who evaluates them.",
      },
      {
        heading: "Structured Onboarding Plans",
        content:
          "A 30-60-90 day plan sets expectations: 30 days — learn the systems, team and processes, complete small tasks; 60 days — own medium features, contribute in reviews; 90 days — work independently, own an area. Include documentation (architecture overviews, runbooks, glossary), shadowing (on-call, customer calls), and regular check-ins with the manager. Measure time-to-productivity and gather feedback from new hires to improve the process.",
      },
      {
        heading: "Mentoring, Coaching and Learning Paths",
        content:
          "Mentoring is a longer-term relationship where an experienced person shares advice and perspective. Coaching helps someone find their own answers through questions (e.g. the GROW model: Goal, Reality, Options, Will). Sponsorship is a senior person actively advocating for someone's advancement. Learning paths combine courses, stretch assignments, pairing and conference talks. The 70-20-10 model (a rule of thumb, not a precise measurement) suggests ~70% of learning comes from on-the-job experience, 20% from others, 10% from formal training.",
      },
      {
        heading: "Individual Development Plans",
        content:
          "An IDP captures career goals, skill gaps, development actions (stretch projects, training, mentoring) and timelines, owned by the employee and supported by the manager. Review it regularly, not just at annual reviews. Use a career ladder or competency framework so expectations for each level are clear. Distinguish growth on an IC (individual contributor) track from a management track — both should be valued; if the only way up is management, strong engineers become managers just to progress, and you may lose a great engineer and gain a reluctant manager.",
      },
    ],
  },
  {
    slug: "performance-management-and-feedback",
    title: "Performance Management & Feedback",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "People can't meet expectations they don't know, and they can't improve without timely feedback. Use case 1: An engineer's code reviews are dismissive; specific, prompt feedback fixes it before it damages the team. Use case 2: Annual review ratings surprise people because feedback only happened once a year. Use case 3: A struggling team member needs a performance improvement plan that is fair and documented. The GQ checks goal setting, feedback models, reviews and handling underperformance.",
      },
      {
        heading: "Setting Clear Expectations",
        content:
          "Use SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound. OKRs (Objectives and Key Results) align individual or team goals with company objectives — objectives are qualitative and inspiring, key results are measurable outcomes. Combine 'what' (results) with 'how' (behaviours and values) — otherwise someone who hits targets by bulldozing colleagues looks like a top performer while the team around them suffers. Document expectations by role and level so people understand what good looks like.",
      },
      {
        heading: "Giving Feedback",
        content:
          "Feedback should be timely (while the details are fresh), specific, behaviour-focused (not personality — people can change what they do, but a label like 'you're careless' just feels like an attack), and actionable. The SBI model: Situation (when/where), Behaviour (what you observed), Impact (the effect). Balance positive (reinforcing) and constructive (redirecting) feedback; praise publicly, give critical feedback privately, because criticism in front of others embarrasses people and makes them defend themselves instead of listening. Radical Candor describes caring personally while challenging directly. Ask for feedback too — and act on it. Regular one-on-ones are the main venue.",
        code: `SBI example:
Situation: "In yesterday's design review..."
Behaviour: "...you interrupted Priya three times before she finished her proposal."
Impact:    "She stopped contributing, and we lost her perspective on the caching issue."`,
      },
      {
        heading: "Performance Reviews",
        content:
          "Reviews summarise performance over a period; nothing in them should be a surprise if feedback has been continuous. Gather evidence across the period (avoid recency bias), use multiple sources (360-degree feedback from peers, reports, stakeholders), and calibrate ratings across managers to reduce bias and inconsistency. Watch for halo/horn effects (one trait colouring everything) and central tendency (rating everyone average).",
      },
      {
        heading: "Coaching and Underperformance",
        content:
          "First diagnose the cause: unclear expectations, skill gap, lack of resources, personal circumstances, or motivation. Address it early with coaching and support — small problems left alone become big ones, and the person loses time they could have used to improve. If performance doesn't improve, a Performance Improvement Plan (PIP) sets specific goals, support and a timeline, documented and involving HR. Be fair and consistent; document conversations, so there's a clear record of what was agreed and the process can be shown to be fair if it's later challenged. Recognise strong performance too — recognition is a powerful, low-cost motivator.",
      },
    ],
  },
  {
    slug: "team-leadership-and-delegation",
    title: "Team Leadership & Delegation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A TPM's impact scales through other people, not their own output. Use case 1: A TPM who reviews every decision becomes the bottleneck; delegating with clear boundaries speeds the team up. Use case 2: A senior engineer is ready for more — delegating ownership of a technical decision grows a future leader. Use case 3: A new team needs more direction while an experienced one needs autonomy. The GQ checks delegation, leadership styles, autonomy and building leadership capacity.",
      },
      {
        heading: "Leadership Styles",
        content:
          "Situational Leadership (Hersey–Blanchard) matches style to the person's competence and commitment for a task: Directing (low competence — clear instructions), Coaching (some competence — direction plus support), Supporting (high competence, variable confidence — encourage and involve), Delegating (high competence and commitment — hand over). Servant leadership puts the team's needs first — removing blockers, enabling growth. Transformational leaders inspire through vision; transactional leaders rely on rewards and structure.",
      },
      {
        heading: "Delegating Effectively",
        content:
          "Delegate outcomes, not just tasks: explain the goal, why it matters, constraints, deadline, and the level of authority (e.g. 'recommend', 'decide and inform me', 'decide'). Match tasks to people's skills and development goals. Provide resources and check-in points, then resist micromanaging — it signals distrust and keeps you as the bottleneck. You can delegate authority but not ultimate accountability: if it goes wrong you still answer for it, which is why agreed check-ins matter. Common mistakes: delegating only unpleasant work (people stop seeing delegation as growth), taking work back at the first problem (they learn you don't trust them and stop owning things), and unclear decision rights (they either wait for permission or overstep).",
      },
      {
        heading: "Empowerment and Autonomy",
        content:
          "Daniel Pink's motivators: autonomy, mastery and purpose. Give teams clear goals and context, then let them decide how. Psychological safety (Amy Edmondson) — people feel safe to speak up, admit mistakes and take risks — was the most important factor in team effectiveness in Google's Project Aristotle study of its own teams — without it, people hide problems and mistakes until they become expensive. Leaders build it by inviting input, responding constructively to bad news, and admitting their own mistakes.",
      },
      {
        heading: "Building Leadership Capacity",
        content:
          "Grow leaders by giving stretch ownership (leading a project, running a meeting, mentoring a new hire), coaching on decisions, and making succession plans so no role is a single point of failure. Tuckman's stages — forming, storming, norming, performing (and adjourning) — help you adjust leadership as a team matures: more structure early, more delegation later.",
      },
    ],
  },
  {
    slug: "conflict-resolution-and-employee-relations",
    title: "Conflict Resolution & Employee Relations",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Conflict is inevitable on teams under deadline pressure; unmanaged, it destroys trust and productivity. Use case 1: Two senior engineers clash over architecture and the team splits into camps — the TPM facilitates a decision based on criteria, not personalities. Use case 2: A team member feels repeatedly excluded from meetings and quietly disengages. Use case 3: A complaint involves potential harassment and must be escalated to HR immediately. The GQ checks early detection, conflict modes, facilitation and when to involve HR.",
      },
      {
        heading: "Sources and Early Signs",
        content:
          "Common sources: competing priorities, resource scarcity, unclear roles, differing technical opinions, communication styles, schedule pressure and personality differences. Task conflict (about ideas) can be healthy; relationship conflict (personal) is usually harmful. Early signs: passive-aggressive comments, cliques, withdrawal from meetings, rising tension in reviews, and escalations that skip the team.",
      },
      {
        heading: "Conflict-Handling Modes",
        content:
          "The Thomas-Kilmann model has five modes based on assertiveness and cooperativeness: Competing (win-lose, for emergencies), Collaborating (win-win, find a solution meeting both needs — best for important issues with time to solve), Compromising (each gives something up), Avoiding (postpone — useful when emotions are high or the issue is trivial), and Accommodating (yield to the other side — preserves relationships). Collaborating/problem-solving is generally the most effective for lasting resolution.",
      },
      {
        heading: "Facilitating Difficult Conversations",
        content:
          "Meet privately, listen actively to each side, separate people from the problem, and focus on interests rather than positions (Getting to Yes). Use 'I' statements and describe behaviour, not character. Find shared goals, generate options together, and agree on concrete next steps. For technical disputes, agree on decision criteria first, then evaluate options against them; record the decision (e.g. an ADR) and its owner — 'disagree and commit' once decided.",
      },
      {
        heading: "Employee Relations and Escalation",
        content:
          "Some issues must go to HR promptly: harassment, discrimination, threats, safety concerns, and legal or policy violations. Don't promise confidentiality you can't keep — once you hear about harassment or a safety risk, company policy (and sometimes the law) may require you to report it, and breaking a promise destroys trust. Document facts objectively with dates. Treat people consistently and follow company policy. Maintain team cohesion under stress with clear priorities, fair workload distribution, recognition, and team rituals such as retrospectives where concerns can be raised safely.",
      },
    ],
  },
  {
    slug: "recruitment-and-selection",
    title: "Recruitment & Selection",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every hire shapes the team for years, and a bad hire is costly to fix. Use case 1: A vague job description attracts hundreds of mismatched applicants. Use case 2: Unstructured interviews lead each interviewer to assess different things, so decisions come down to gut feel. Use case 3: A strong candidate declines because the process took six weeks. The GQ checks role definition, screening, structured interviewing, assessing fit fairly and making hiring decisions.",
      },
      {
        heading: "Defining the Role",
        content:
          "Start with the problem the hire will solve and the outcomes expected in the first year. Write a job description with responsibilities, must-have vs nice-to-have skills, level, and team context. Keep must-haves genuinely essential — long requirement lists discourage qualified candidates, particularly from under-represented groups. Agree a scorecard of competencies with the hiring panel before interviewing.",
      },
      {
        heading: "Sourcing and Screening",
        content:
          "Sources include referrals, job boards, LinkedIn outreach, communities and events, and internal mobility. Screen consistently against the must-haves — applying different bars to different candidates is unfair, lets bias in, and is hard to defend if a decision is challenged; a short recruiter or hiring manager screen confirms interest, logistics and basics. Use inclusive language in job ads and diverse sourcing channels to widen the pool.",
      },
      {
        heading: "Structured and Technical Interviews",
        content:
          "Structured interviews ask every candidate the same core questions and score answers against a rubric — they are far more predictive and fairer than unstructured chats. Behavioural questions ('Tell me about a time when…') answered with STAR (Situation, Task, Action, Result) reveal past behaviour. Technical assessments should reflect real work: system design, pair programming, code review, or a reasonable take-home. Assign each interviewer specific competencies to avoid overlap — otherwise four people may all probe coding while nobody assesses communication.",
      },
      {
        heading: "Assessing Fit and Deciding",
        content:
          "Assess 'values fit' or 'culture add' — alignment with how the team works and what new perspective the candidate brings — rather than 'culture fit' as 'people like us', which breeds bias. Interviewers submit independent written feedback before the debrief to avoid groupthink and anchoring. Decide against the scorecard; check references. Move quickly, keep candidates informed, and give a good experience to everyone — rejected candidates talk too.",
      },
    ],
  },
  {
    slug: "compensation-and-benefits",
    title: "Compensation & Benefits",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Pay isn't the only motivator, but unfair pay is a powerful demotivator and a top reason engineers leave. Use case 1: A high performer learns a new hire at the same level earns 20% more — the TPM needs to understand bands and advocate for an adjustment. Use case 2: A candidate asks how equity works in their offer. Use case 3: A team member asks why their raise was smaller than expected. The GQ checks compensation philosophy, salary bands, variable pay and equity, benefits and advocating for fairness.",
      },
      {
        heading: "Compensation Philosophy and Bands",
        content:
          "A compensation philosophy defines how the company pays relative to the market (lead, match or lag — e.g. 'pay at the 75th percentile'). Salary bands set a minimum, midpoint and maximum for each level, based on market benchmarking data. Compa-ratio = salary ÷ band midpoint (1.0 = at midpoint). Range penetration = (salary − min) ÷ (max − min) shows where someone sits within the band. Pay transparency laws in a growing number of places require posting salary ranges.",
        code: `Band for Senior Engineer: min $120k – mid $140k – max $160k
Salary $126k → compa-ratio 126/140 = 0.90 (below midpoint)
             → range penetration (126−120)/(160−120) = 6/40 = 15%`,
      },
      {
        heading: "Total Rewards",
        content:
          "Total compensation = base salary + variable pay (bonuses, commissions, profit sharing) + equity (stock options, RSUs) + benefits (health insurance, retirement contributions, PTO, parental leave, learning budgets, wellness) + perks. Equity often vests over four years with a one-year cliff. Non-financial rewards — growth, flexibility, recognition, meaningful work — also matter heavily for retention.",
      },
      {
        heading: "Pay Equity and Advocacy",
        content:
          "Pay equity means comparable pay for comparable work regardless of gender, race or other protected characteristics. Pay compression happens when new hires' market-rate salaries approach or exceed those of experienced staff. Managers advocate by gathering data (market rates, performance evidence, internal comparisons), raising issues during compensation cycles, and working with HR. Explain decisions transparently within policy, but never reveal another employee's salary — it's confidential personal data. (Employees themselves are often legally protected when discussing their own pay, so managers shouldn't forbid that.)",
      },
      {
        heading: "Conversations About Pay",
        content:
          "Separate performance feedback from pay conversations where possible so the feedback is heard — once a number is on the table, people tend to hear only the number. Explain how pay is set (bands, market data, performance) and what a person can do to grow it (promotion criteria). Avoid promises you can't keep: a raise you hinted at but can't deliver damages trust more than a clear 'not this cycle'. Off-cycle adjustments may be justified for retention risks or equity corrections.",
      },
    ],
  },
  {
    slug: "diversity-and-legal-compliance",
    title: "Diversity & Legal Compliance",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Diverse teams tend to make better decisions (more perspectives catch more blind spots) and build products that work for more people — and managers carry legal responsibilities in hiring, promotion and day-to-day treatment. Use case 1: An interview panel keeps rejecting candidates for 'not being a culture fit', masking bias. Use case 2: A team member requests an accommodation for a disability, and the manager must respond appropriately. Use case 3: An offhand joke in a meeting creates a hostile environment. The GQ checks unconscious bias, inclusive practices and relevant employment law principles.",
      },
      {
        heading: "Diversity, Equity and Inclusion",
        content:
          "Diversity is the mix of people (backgrounds, identities, experiences). Equity is fair treatment and access, recognising that people start from different places. Inclusion is whether people feel respected, heard and able to contribute. Belonging follows from inclusion. Inclusive practices: rotate meeting facilitation, make space for quieter voices, share high-visibility work fairly, and use structured, criteria-based decisions for hiring and promotions.",
      },
      {
        heading: "Unconscious Bias",
        content:
          "Unconscious biases are automatic mental shortcuts. Common ones: affinity bias (favouring people like us), confirmation bias (seeking evidence for first impressions), halo/horn effect (one trait colours everything), attribution bias, and name or accent bias in screening. Counter them with structured interviews and rubrics, diverse panels, independent feedback before debriefs, blind CV screening where practical, and data on outcomes (hiring and promotion rates by group).",
      },
      {
        heading: "Employment Law Principles",
        content:
          "Laws vary by country, but core principles are widely shared. Anti-discrimination laws prohibit decisions based on protected characteristics (in the US, Title VII covers race, colour, religion, sex and national origin; other laws cover age (ADEA, for workers 40 and over) and disability (ADA)). Reasonable accommodations must be provided for disabilities and often religious practices, unless they would cause the employer undue hardship. Harassment, including a hostile work environment, is prohibited. Retaliation against someone who raises a complaint is illegal. Equal pay laws require equal pay for equal work. Wage and hour rules, family and medical leave, and data privacy (e.g. GDPR for employee data) also apply.",
      },
      {
        heading: "Manager Responsibilities",
        content:
          "Ask only job-related interview questions — never about age, marital status, pregnancy, religion or similar: the answer can't lawfully be used, and if the candidate is rejected, having asked looks like evidence it was used. Apply policies consistently and document decisions with objective reasons. Escalate complaints to HR promptly, protect complainants from retaliation, and don't investigate serious issues alone — an untrained investigation can miss or taint evidence and look biased. When in doubt, involve HR or legal early — managers can create liability for the company through their actions.",
      },
    ],
  },
];
