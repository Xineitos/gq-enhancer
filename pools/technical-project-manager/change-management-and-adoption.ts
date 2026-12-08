import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Change Models";
const B = "Managing Resistance";
const C = "Training and Communication";
const D = "Transition Strategies";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "change-management-and-adoption",
  idPrefix: "tpm.change",
  questions: [
    q(A, "ADKAR stands for?", ["Analyse, Design, Knowledge, Act, Review", "Awareness, Desire, Knowledge, Ability, Reinforcement", "Agree, Do, Keep, Adapt, Repeat", "None"], 1, "Prosci."),
    q(A, "ADKAR describes change at which level?", ["Organisational only", "The individual", "Financial", "Technical"], 1, "Personal journey."),
    q(A, "First step of Kotter's 8-step model?", ["Celebrate wins", "Create a sense of urgency", "Remove barriers", "Institute change"], 1, "Urgency."),
    q(A, "Kotter's guiding coalition is?", ["A union", "A group of influential leaders driving the change", "Customers", "Vendors"], 1, "Leadership group."),
    q(A, "Why generate short-term wins (Kotter)?", ["Vanity", "Build momentum and credibility", "Required", "Close early"], 1, "Momentum."),
    q(A, "Kotter's final step?", ["Create urgency", "Institute (anchor) the change in culture", "Form coalition", "Communicate vision"], 1, "Make it stick."),
    q(A, "Lewin's model stages?", ["Plan, do, check", "Unfreeze, change, refreeze", "Start, middle, end", "Form, storm, norm"], 1, "Three stages."),
    q(A, "'Unfreeze' means?", ["Stop work", "Prepare people by challenging the status quo", "Delete old system", "Train"], 1, "Readiness."),
    q(A, "'Refreeze' means?", ["Undo change", "Stabilise and embed the new way of working", "Pause", "Train more"], 1, "Embed."),
    q(A, "The change curve describes?", ["Budget", "Emotional reactions: shock, denial, frustration, then acceptance and integration", "Velocity", "Adoption cost"], 1, "Kübler-Ross."),
    q(A, "Users have knowledge of a new tool but still don't use it. Which ADKAR element may be missing?", ["Awareness", "Desire or reinforcement", "Knowledge", "Nothing"], 1, "Motivation."),
    q(A, "Users want to adopt but lack skills. Missing element?", ["Desire", "Ability (and possibly knowledge)", "Awareness", "Reinforcement"], 1, "Skills."),
    q(B, "Common causes of resistance?", ["Laziness only", "Fear of loss, lack of understanding, past bad experiences", "Too much training", "Good communication"], 1, "Roots."),
    q(B, "Explaining 'why' matters because?", ["It doesn't", "People resist change they don't understand", "Legal", "Required"], 1, "Purpose."),
    q(B, "Change champions are?", ["Critics", "Respected people in each team who advocate and support peers", "Consultants only", "Executives only"], 1, "Peer influence."),
    q(B, "Resistance should be treated as?", ["Insubordination", "Information about what's missing", "Irrelevant", "A firing offence"], 1, "Signal."),
    q(B, "Visible executive sponsorship helps because?", ["Decoration", "It signals priority and legitimacy", "Legal", "Payroll"], 1, "Sponsorship."),
    q(B, "Involving users early in design helps?", ["Nothing", "Ownership and fewer surprises", "Delays", "Costs only"], 1, "Participation."),
    q(B, "A powerful department resists the new system. Approach?", ["Force it", "Engage their leaders, understand concerns, adapt where reasonable", "Ignore them", "Exclude them"], 1, "Engage."),
    q(B, "Fear of losing status or competence is addressed by?", ["Ignoring it", "Training, support and showing new opportunities", "Threats", "Silence"], 1, "Address fears."),
    q(B, "Quick wins help reduce resistance by?", ["Nothing", "Showing tangible benefits early", "Adding work", "Hiding problems"], 1, "Proof."),
    q(C, "A stakeholder impact assessment identifies?", ["Salaries", "Who is affected by the change and how much", "Budgets", "Code"], 1, "Impact."),
    q(C, "Change communication should be?", ["One email", "Repeated through multiple channels in waves", "Secret", "Only at launch"], 1, "Repetition."),
    q(C, "Effective training is?", ["Generic and months early", "Role-based, hands-on and close to go-live", "Optional", "Only documentation"], 1, "Relevant timing."),
    q(C, "Super-users are?", ["Admins only", "Trained power users who support colleagues locally", "Vendors", "Executives"], 1, "Local support."),
    q(C, "Adoption metrics include?", ["Salaries", "Usage rates, proficiency, support tickets and feedback", "Code size", "Velocity"], 1, "Measure."),
    q(C, "Office hours and FAQs after launch help?", ["Nothing", "Users get help quickly and adoption continues", "Delay", "Cost only"], 1, "Support."),
    q(C, "Training too early causes?", ["Better retention", "People forget before they need it", "Faster adoption", "Nothing"], 1, "Timing."),
    q(C, "A new tool launched on time but teams keep using spreadsheets. Likely cause?", ["Bad luck", "Poor change management: unclear why, little training", "Too much training", "Good adoption"], 1, "Adoption failure."),
    q(C, "Communication waves typically go?", ["Launch only", "Announce, explain, prepare, launch, reinforce", "Random", "Once"], 1, "Sequence."),
    q(C, "Feedback channels during rollout help?", ["Nothing", "Detect problems and adjust", "Slow down", "Blame"], 1, "Listen."),
    q(D, "Big-bang cutover?", ["Gradual", "Switches everyone at once — simple but risky", "Runs both systems", "Pilot first"], 1, "All at once."),
    q(D, "Phased rollout?", ["All at once", "Moves groups or features in stages", "Never ends", "Pilot only"], 1, "Stages."),
    q(D, "Parallel running?", ["Cheap", "Old and new systems run together for a period — safer but costly", "Big-bang", "No testing"], 1, "Both systems."),
    q(D, "A pilot launch?", ["Everyone", "Starts with a small group to learn before wider rollout", "No users", "Final step"], 1, "Learn first."),
    q(D, "Canary releases in software?", ["Bird watching", "Release to a small share of users first, then expand", "Big-bang", "Rollback"], 1, "Gradual exposure."),
    q(D, "A cutover plan includes?", ["Only a date", "Go/no-go criteria, data migration and validation, rollback steps", "Salaries", "Marketing only"], 1, "Plan."),
    q(D, "Hypercare means?", ["Medical care", "Intensive support immediately after go-live", "Training", "Decommission"], 1, "Post-launch."),
    q(D, "Why plan decommissioning of the old system?", ["Optional", "Avoid paying for and supporting two systems indefinitely", "Legal only", "Nothing"], 1, "Finish the job."),
    q(D, "Data migration validation ensures?", ["Speed", "Data was moved completely and correctly", "Users are trained", "Costs drop"], 1, "Integrity."),
    q(D, "Which strategy has lowest risk but highest cost?", ["Big-bang", "Parallel running", "Pilot", "None"], 1, "Duplicate effort."),
    q(D, "Feature flags help transitions by?", ["Removing features", "Turning new functionality on gradually and rolling back quickly", "Skipping tests", "Nothing"], 1, "Control."),
    q(D, "Rollback steps should be?", ["Improvised", "Defined and tested before cutover", "Skipped", "Secret"], 1, "Ready."),
    q(D, "Go/no-go meetings decide?", ["Salaries", "Whether readiness criteria are met to proceed", "Budgets", "Hiring"], 1, "Readiness."),
    q(A, "Change management differs from change control because?", ["Same", "Change management is about people adopting change; change control manages scope changes", "Change control is about people", "Neither exists"], 1, "Distinction."),
    q(B, "Middle managers matter in change because?", ["They don't", "They translate the change for their teams and influence adoption", "Legal", "Payroll"], 1, "Key influencers."),
    q(C, "Tailoring messages by audience means?", ["One message for all", "Explaining what changes for each group specifically", "Hiding info", "Only executives"], 1, "Relevance."),
    q(A, "Reinforcement (ADKAR) includes?", ["Firing", "Recognition, measurement and removing old workarounds", "Training only", "Nothing"], 1, "Sustain."),
    q(D, "Success of a change is ultimately measured by?", ["Go-live date", "Adoption and realised benefits", "Training hours", "Emails sent"], 1, "Outcomes."),
    q(B, "Communicating only benefits and hiding downsides risks?", ["Nothing", "Loss of trust when downsides appear", "Faster adoption", "Better morale"], 1, "Honesty."),
  ],
};
