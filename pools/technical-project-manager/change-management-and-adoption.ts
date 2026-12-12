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
    q(A, "ADKAR stands for?", ["Analyse, Design, Knowledge, Act, Review", "Awareness, Desire, Knowledge, Ability, Reinforcement", "Assess, Decide, Kick off, Adopt, Reinforce", "Alignment, Delivery, Knowledge, Action, Results"], 1, "Prosci."),
    q(A, "ADKAR describes change at which level?", ["Organisational only", "The individual", "Financial", "Technical"], 1, "Personal journey."),
    q(A, "First step of Kotter's 8-step model?", ["Celebrate the early wins", "Create a sense of urgency", "Remove the main barriers", "Institute the change"], 1, "Urgency."),
    q(A, "Kotter's guiding coalition is?", ["A union that represents the affected staff", "Influential leaders driving the change", "A panel of key customers giving feedback", "A group of external vendors and partners"], 1, "Leadership group."),
    q(A, "Why generate short-term wins (Kotter)?", ["Mainly for vanity metrics", "To build momentum and credibility", "The model requires them", "To close the project early"], 1, "Momentum."),
    q(A, "Kotter's final step?", ["Create a strong sense of urgency first", "Anchor the change in the culture", "Form the guiding coalition of leaders", "Communicate the vision to everyone"], 1, "Make it stick."),
    q(A, "Lewin's model stages?", ["Plan, do, check", "Unfreeze, change, refreeze", "Start, middle, end", "Form, storm, norm"], 1, "Three stages."),
    q(A, "'Unfreeze' means?", ["Stop all current work until the change is ready", "Prepare people by challenging the status quo", "Delete the old system before introducing the new", "Run the training sessions for the new process"], 1, "Readiness."),
    q(A, "'Refreeze' means?", ["Undo the change if adoption is too slow", "Stabilise and embed the new way of working", "Pause the rollout for a formal review", "Run another round of training sessions"], 1, "Embed."),
    q(A, "The change curve describes?", ["How the change budget is spent over the months", "Feelings: shock, denial, frustration, then acceptance", "How team velocity changes during the rollout", "How adoption costs fall as more people join"], 1, "Kübler-Ross."),
    q(A, "Users have knowledge of a new tool but still don't use it. Which ADKAR element may be missing?", ["Awareness of the change", "Desire or reinforcement", "Knowledge of the tool", "Nothing — it's fine"], 1, "Motivation."),
    q(A, "Users want to adopt but lack skills. Missing element?", ["Desire to change", "Ability (and maybe knowledge)", "Awareness of the change", "Reinforcement after launch"], 1, "Skills."),
    q(B, "Common causes of resistance?", ["Laziness among staff, and nothing else", "Fear of loss, unclear reasons, bad past experiences", "Too much training delivered far in advance", "Communication that's simply too clear and frequent"], 1, "Roots."),
    q(B, "Explaining 'why' matters because?", ["It doesn't really matter for adoption", "People resist change they don't understand", "It's a legal requirement in most countries", "The ADKAR model requires a written why"], 1, "Purpose."),
    q(B, "Change champions are?", ["The loudest critics of the change in each team", "Respected people in each team who support peers", "External consultants hired to run the change", "Executives who sponsor the change from above"], 1, "Peer influence."),
    q(B, "Resistance should be treated as?", ["Insubordination to be stopped", "Information about what's missing", "Irrelevant noise to ignore", "A disciplinary matter"], 1, "Signal."),
    q(B, "Visible executive sponsorship helps because?", ["It's mostly decoration for the launch", "It signals priority and legitimacy", "It's a legal requirement for change", "It affects the payroll of the teams"], 1, "Sponsorship."),
    q(B, "Involving users early in design helps?", ["Nothing in particular", "Ownership and fewer surprises", "Mostly delays to the plan", "Only extra cost"], 1, "Participation."),
    q(B, "A powerful department resists the new system. Approach?", ["Force it through regardless of their objections", "Engage their leaders, hear concerns, adapt where reasonable", "Ignore them and carry on with the rollout as planned", "Exclude them from the change until they come round"], 1, "Engage."),
    q(B, "Fear of losing status or competence is addressed by?", ["Ignoring it until the feeling passes", "Training, support and showing new opportunities", "Warnings about the consequences of not adapting", "Saying nothing, so it doesn't become an issue"], 1, "Address fears."),
    q(B, "Quick wins help reduce resistance by?", ["They don't reduce it at all", "Showing tangible benefits early", "Adding extra work for teams", "Hiding the remaining problems"], 1, "Proof."),
    q(C, "A stakeholder impact assessment identifies?", ["Salaries affected by the change", "Who is affected, and how much", "Budgets for each department", "Code that has to change"], 1, "Impact."),
    q(C, "Change communication should be?", ["A single email at launch", "Repeated across channels in waves", "Kept secret until go-live", "Only on the launch day"], 1, "Repetition."),
    q(C, "Effective training is?", ["Generic, and months before launch", "Role-based, hands-on, close to go-live", "Optional for anyone who wants it", "Documentation, and nothing else"], 1, "Relevant timing."),
    q(C, "Super-users are?", ["System admins with full access, and only them", "Trained power users who help colleagues", "The vendor's support staff on site", "Senior executives who sponsor the tool"], 1, "Local support."),
    q(C, "Adoption metrics include?", ["Salaries and grades of the users", "Usage, proficiency, support tickets, feedback", "Size of the codebase that changed", "Team velocity before and after launch"], 1, "Measure."),
    q(C, "Office hours and FAQs after launch help?", ["Nothing that can really be measured", "Users get help fast, so adoption continues", "They mostly delay the wider rollout", "They only add support cost after launch"], 1, "Support."),
    q(C, "Training too early causes?", ["Better retention of skills", "People forget before they need it", "Faster adoption at launch", "Nothing in particular"], 1, "Timing."),
    q(C, "A new tool launched on time but teams keep using spreadsheets. Likely cause?", ["Just bad luck with the launch timing", "Poor change management: unclear why, little training", "Too much training delivered too early", "Adoption is actually going well for most teams"], 1, "Adoption failure."),
    q(C, "Communication waves typically go?", ["Launch day only, in one big announcement", "Announce, explain, prepare, launch, reinforce", "A random schedule chosen by each team", "Once, a week before the launch date"], 1, "Sequence."),
    q(C, "Feedback channels during rollout help?", ["Nothing useful", "Spot problems early and adjust", "They slow the rollout down", "They help assign blame"], 1, "Listen."),
    q(D, "Big-bang cutover?", ["A gradual switch, one team at a time", "Everyone switches at once — simple but risky", "Running both systems side by side for months", "Starting with a pilot group before others"], 1, "All at once."),
    q(D, "Phased rollout?", ["Everyone switches at once", "Groups or features move in stages", "A rollout that never really ends", "A pilot, and nothing more"], 1, "Stages."),
    q(D, "Parallel running?", ["The cheapest of all the transition options", "Old and new run together for a while — safer but costly", "Another name for a big-bang cutover with rollback", "Going live with no testing in either system"], 1, "Both systems."),
    q(D, "A pilot launch?", ["A launch for every user at the same moment", "A small group first, to learn before wider rollout", "A launch with no real users, only testers", "The final step once everyone has moved"], 1, "Learn first."),
    q(D, "Canary releases in software?", ["Monitoring each release by hand overnight", "Releasing to a small share of users, then expanding", "A big-bang release to all users at once", "Rolling back a release that has failed"], 1, "Gradual exposure."),
    q(D, "A cutover plan includes?", ["Only the cutover date and the agreed time window", "Go/no-go criteria, migration and checks, rollback steps", "Salaries and overtime rates for the cutover team", "Marketing and launch materials for the customers"], 1, "Plan."),
    q(D, "Hypercare means?", ["Medical support for staff", "Intensive support right after go-live", "Training before go-live", "Decommissioning the old system"], 1, "Post-launch."),
    q(D, "Why plan decommissioning of the old system?", ["It's optional once the new system is live", "Avoid paying for and running two systems forever", "It's only a legal or compliance step", "Nothing — old systems switch themselves off"], 1, "Finish the job."),
    q(D, "Data migration validation ensures?", ["The migration completes quickly", "Data moved completely and correctly", "Users have been trained on the data", "Storage costs go down afterwards"], 1, "Integrity."),
    q(D, "Which strategy has lowest risk but highest cost?", ["Big-bang", "Parallel running", "Pilot", "None"], 1, "Duplicate effort."),
    q(D, "Feature flags help transitions by?", ["Removing old features as quickly as possible", "Turning new features on gradually; rolling back fast", "Skipping testing for small or low-risk features", "Nothing — they only apply to business changes"], 1, "Control."),
    q(D, "Rollback steps should be?", ["Improvised on the night if needed", "Defined and tested before cutover", "Skipped to save time", "Kept secret from the team"], 1, "Ready."),
    q(D, "Go/no-go meetings decide?", ["Salaries and bonuses for the release team", "Whether readiness criteria are met to proceed", "Budgets and funding for the next phase", "Hiring and staffing for the support team"], 1, "Readiness."),
    q(A, "Change management differs from change control because?", ["They're the same thing under different names", "Management is about people adopting; control manages scope changes", "Control is about people adopting; management handles scope", "Neither exists as a real discipline in practice"], 1, "Distinction."),
    q(B, "Middle managers matter in change because?", ["They don't really matter once execs back it", "They translate it for their teams and shape adoption", "It's a legal requirement to involve them", "They control the payroll for their teams"], 1, "Key influencers."),
    q(C, "Tailoring messages by audience means?", ["One message for every audience, kept consistent", "What changes for each group specifically", "Hiding some of the detail from certain groups", "Messaging the executives and nobody else"], 1, "Relevance."),
    q(A, "Reinforcement (ADKAR) includes?", ["Penalties for people who don't adopt it", "Recognition, measurement, removing old workarounds", "More training sessions, and nothing else", "Nothing — reinforcement ends at launch"], 1, "Sustain."),
    q(D, "Success of a change is ultimately measured by?", ["Hitting the go-live date", "Adoption and realised benefits", "Hours of training delivered", "Emails sent to staff"], 1, "Outcomes."),
    q(B, "Communicating only benefits and hiding downsides risks?", ["Nothing — it keeps morale up", "Lost trust once downsides appear", "Faster, smoother adoption", "Better morale long term"], 1, "Honesty."),
  ],
};
