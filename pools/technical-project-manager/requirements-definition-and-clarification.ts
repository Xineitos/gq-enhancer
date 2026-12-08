import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Types of Requirements";
const B = "Elicitation Techniques";
const C = "User Stories and Acceptance Criteria";
const D = "Clarifying and Validating Requirements";
const E = "Common Pitfalls";

export const pool: TopicPool = {
  kind: "topic",
  subject: "technical-project-manager",
  topicSlug: "requirements-definition-and-clarification",
  idPrefix: "tpm.req",
  questions: [
    q(A, "'Reduce checkout abandonment by 10%' is which type of requirement?", ["Functional", "Business requirement", "Constraint", "Non-functional"], 1, "A goal."),
    q(A, "'The system shall email a password reset link' is?", ["Non-functional", "Functional", "Business", "Assumption"], 1, "Behaviour."),
    q(A, "'Pages load in under 2 seconds' is?", ["Functional", "Non-functional", "Constraint", "Business"], 1, "Quality attribute."),
    q(A, "'Must run on AWS' is best described as?", ["Functional requirement", "Constraint", "User story", "Assumption"], 1, "Limits the solution."),
    q(A, "An assumption is?", ["A verified fact", "Something believed true but not yet verified", "A constraint", "A defect"], 1, "Record and validate."),
    q(A, "Why record assumptions?", ["Bureaucracy", "Wrong assumptions become risks", "Required by Jira", "To delay work"], 1, "Risk source."),
    q(A, "Which is a non-functional requirement?", ["Users can add items to a cart", "System must be available 99.9% of the time", "Users can search by name", "Admins can delete users"], 1, "Availability."),
    q(A, "Security, scalability and accessibility are?", ["Functional requirements", "Non-functional requirements", "Constraints only", "Business goals"], 1, "Qualities."),
    q(A, "Which describes what users need to accomplish?", ["Constraints", "Stakeholder/user requirements", "Assumptions", "Defects"], 1, "User needs."),
    q(A, "Non-functional requirements discovered late usually cause?", ["Nothing", "Costly redesign and rework", "Faster delivery", "Fewer tests"], 1, "Capture early."),
    q(B, "Which technique gives deep context from one stakeholder?", ["Survey", "Interview", "Document analysis", "Brainstorming"], 1, "One-on-one."),
    q(B, "Which technique aligns many stakeholders at once?", ["Interview", "Facilitated workshop (e.g. JAD)", "Observation", "Survey"], 1, "Group alignment."),
    q(B, "Watching users do their actual work is?", ["Survey", "Observation / job shadowing", "Prototyping", "Interview"], 1, "See real behaviour."),
    q(B, "Best technique to gather input from 500 users quickly?", ["Interviews", "Survey", "Job shadowing", "JAD"], 1, "Scale."),
    q(B, "Reviewing support tickets and regulations is?", ["Observation", "Document analysis", "Interview", "Prototyping"], 1, "Existing sources."),
    q(B, "Why use prototypes or wireframes?", ["Decoration", "Stakeholders react to something concrete, exposing misunderstandings early", "Replace testing", "Required"], 1, "Concrete feedback."),
    q(B, "A stakeholder asks for 'a button that exports to Excel'. Best next question?", ["Which colour?", "Why do you need it — what problem are you solving?", "When can I go?", "Who's paying?"], 1, "Find the real need."),
    q(B, "What's a risk of relying only on interviews?", ["None", "Conflicting views stay unresolved and group dynamics are missed", "Too fast", "Too cheap"], 1, "Combine techniques."),
    q(B, "Users say they follow a process but observation shows workarounds. This shows?", ["Users lie", "Stated and actual behaviour differ — observation reveals reality", "Process is perfect", "Nothing"], 1, "Tacit knowledge."),
    q(B, "Combining elicitation techniques is recommended because?", ["Bureaucracy", "Each reveals different information", "Required by PMI", "It's faster"], 1, "Triangulation."),
    q(C, "Standard user story format?", ["The system shall…", "As a <role>, I want <capability>, so that <benefit>", "Given/When/Then only", "Task: do X"], 1, "Who, what, why."),
    q(C, "What does INVEST stand for?", ["Important, New, Valuable…", "Independent, Negotiable, Valuable, Estimable, Small, Testable", "Integrated, Necessary, Visible…", "None"], 1, "Story quality."),
    q(C, "Acceptance criteria define?", ["Who builds it", "When a story is done — testable conditions", "The sprint", "Estimates"], 1, "Done for this story."),
    q(C, "Which acceptance criterion is testable?", ["Search should be fast", "95% of searches return within 2 seconds", "Search should be nice", "Search works well"], 1, "Measurable."),
    q(C, "Given/When/Then is commonly used for?", ["Estimates", "Writing acceptance criteria as scenarios", "Budgets", "Risk registers"], 1, "BDD format."),
    q(C, "Definition of Done vs acceptance criteria?", ["Same", "DoD applies to all stories; acceptance criteria are story-specific", "DoD is story-specific", "Neither exists"], 1, "Scope."),
    q(C, "Why include 'so that' in a story?", ["Required syntax", "It explains the value and helps prioritise and design", "Shorter", "Estimation"], 1, "Why."),
    q(C, "A story is too big to finish in a sprint. Action?", ["Keep it", "Split it into smaller, valuable slices", "Delete it", "Extend the sprint"], 1, "Small."),
    q(C, "'Negotiable' in INVEST means?", ["Price can change", "Details can be discussed and refined, not a fixed contract", "It's optional", "Anyone can change it"], 1, "Conversation."),
    q(C, "Who typically writes and owns user stories in Scrum?", ["Testers only", "The product owner (with team input)", "The CEO", "HR"], 1, "Backlog owner."),
    q(D, "Restating a requirement back to the stakeholder helps?", ["Nothing", "Confirm shared understanding", "Delay work", "Avoid documentation"], 1, "Validation."),
    q(D, "Two stakeholders' requirements conflict. First step?", ["Pick your favourite", "Surface it, trace each to business value, and involve the decision-maker", "Ignore both", "Build both"], 1, "Resolve explicitly."),
    q(D, "What does MoSCoW stand for?", ["Most, Some, Could, Won't", "Must, Should, Could, Won't (this time)", "Major, Small, Critical, Weak", "None"], 1, "Prioritisation."),
    q(D, "A glossary helps by?", ["Adding pages", "Ensuring everyone uses terms the same way", "Replacing requirements", "Estimating"], 1, "Shared vocabulary."),
    q(D, "Requirements validation activities include?", ["Coding", "Reviews, walkthroughs, prototypes and sign-off", "Deployment", "Monitoring"], 1, "Confirm correctness."),
    q(D, "Traceability from goals to requirements to tests enables?", ["Nothing", "Assessing the impact of changes and coverage", "Faster coding", "Fewer meetings"], 1, "Links."),
    q(D, "Concrete examples help clarify requirements because?", ["They're shorter", "They expose edge cases and ambiguity", "Required", "Faster"], 1, "Specification by example."),
    q(D, "Which prioritisation compares benefit against cost?", ["MoSCoW", "Value vs effort matrix", "Alphabetical", "FIFO"], 1, "2×2 grid."),
    q(D, "The Kano model classifies features as?", ["Cheap/expensive", "Basic, performance and delight (excitement) features", "Front/back end", "Old/new"], 1, "Customer satisfaction."),
    q(D, "Who should sign off on requirements?", ["Anyone", "The accountable business stakeholder(s)", "Only engineers", "Nobody"], 1, "Authority."),
    q(E, "What is gold-plating?", ["Encrypting data", "Adding features nobody asked for", "Prioritising", "Testing"], 1, "Unrequested scope."),
    q(E, "'Add a dropdown' as a requirement is an example of?", ["Ideal requirement", "Solution-first thinking without the underlying problem", "Non-functional", "Constraint"], 1, "Ask why."),
    q(E, "Legal discovers a data-retention requirement a week before launch. Root cause?", ["Bad luck", "Missing stakeholder identification", "Too much testing", "Fast coding"], 1, "Identify all stakeholders."),
    q(E, "In Agile, are requirements fixed upfront?", ["Yes", "No — refined iteratively, but stories need clear criteria before work starts", "Never written", "Only in sprint 1"], 1, "Progressive elaboration."),
    q(E, "Definition of Ready ensures?", ["Stories are released", "Stories are clear enough to start (criteria, size, dependencies)", "Bugs are closed", "Code is reviewed"], 1, "Ready to work."),
    q(E, "Vague words like 'user-friendly' in requirements should be?", ["Kept", "Replaced with measurable criteria", "Capitalised", "Removed entirely"], 1, "Testable."),
    q(E, "Skipping requirements reviews to save time usually?", ["Saves time overall", "Costs more later in rework", "Has no effect", "Improves quality"], 1, "Early defects are cheaper."),
    q(E, "A requirement has no clear owner. Risk?", ["None", "Nobody can clarify or approve changes", "Faster delivery", "Better quality"], 1, "Accountability."),
    q(E, "Backlog refinement is used to?", ["Deploy code", "Clarify, split and estimate upcoming stories", "Review salaries", "Close sprints"], 1, "Ongoing elaboration."),
    q(E, "A team builds exactly what was written but the user is unhappy. Likely cause?", ["Bad code", "Requirements captured the wrong need", "Too many tests", "Fast delivery"], 1, "Validate needs."),
  ],
};
