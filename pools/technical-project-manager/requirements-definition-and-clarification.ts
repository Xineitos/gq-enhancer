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
    q(A, "An assumption is?", ["A fact that's been verified by testing", "Something believed true but not yet verified", "A fixed constraint on the solution", "A defect raised against the system"], 1, "Record and validate."),
    q(A, "Why record assumptions?", ["It's bureaucracy for the PMO's records", "Wrong assumptions become risks", "Jira requires a field for them", "To delay the start of development"], 1, "Risk source."),
    q(A, "Which is a non-functional requirement?", ["Users can add items to the cart and check out", "System must be available 99.9% of the time", "Users can search for products by name", "Admins can delete user accounts when needed"], 1, "Availability."),
    q(A, "Security, scalability and accessibility are?", ["Functional requirements", "Non-functional requirements", "Constraints only", "Business goals"], 1, "Qualities."),
    q(A, "Which describes what users need to accomplish?", ["Constraints on the solution", "Stakeholder/user requirements", "Assumptions about the context", "Defects found in testing"], 1, "User needs."),
    q(A, "Non-functional requirements discovered late usually cause?", ["Nothing much, if the team is good", "Costly redesign and rework", "Faster delivery overall", "Fewer tests being needed"], 1, "Capture early."),
    q(B, "Which technique gives deep context from one stakeholder?", ["Survey", "Interview", "Document analysis", "Brainstorming"], 1, "One-on-one."),
    q(B, "Which technique aligns many stakeholders at once?", ["One-to-one interviews", "Facilitated workshop (e.g. JAD)", "Observation of the users", "An online survey"], 1, "Group alignment."),
    q(B, "Watching users do their actual work is?", ["A survey of the users", "Observation / job shadowing", "Rapid prototyping", "A structured interview"], 1, "See real behaviour."),
    q(B, "Best technique to gather input from 500 users quickly?", ["Interviews", "Survey", "Job shadowing", "JAD"], 1, "Scale."),
    q(B, "Reviewing support tickets and regulations is?", ["Observation", "Document analysis", "Interview", "Prototyping"], 1, "Existing sources."),
    q(B, "Why use prototypes or wireframes?", ["They make the requirements documents look more professional", "People react to something concrete, exposing misunderstandings", "They replace the need for any user testing later in the project", "The methodology requires them for every single project phase"], 1, "Concrete feedback."),
    q(B, "A stakeholder asks for 'a button that exports to Excel'. Best next question?", ["Which colour the button should be?", "Why do you need it — what problem does it solve?", "When does the export need to go live?", "Who will pay for the export feature?"], 1, "Find the real need."),
    q(B, "What's a risk of relying only on interviews?", ["None — interviews capture everything the team will ever need", "Conflicting views stay unresolved; group dynamics are missed", "They're far too quick to be thorough enough for real projects", "They're too cheap for stakeholders to take them seriously"], 1, "Combine techniques."),
    q(B, "Users say they follow a process but observation shows workarounds. This shows?", ["Users are deliberately misleading the team about their work", "Stated and actual behaviour differ; observation shows reality", "The documented process is working perfectly as designed", "Nothing important for the requirements, so it can be ignored"], 1, "Tacit knowledge."),
    q(B, "Combining elicitation techniques is recommended because?", ["It's bureaucracy that PMI demands", "Each one reveals different information", "PMI requires at least three techniques", "It's faster than using only one"], 1, "Triangulation."),
    q(C, "Standard user story format?", ["The system shall <capability> for <role>", "As a <role>, I want <capability>, so that <benefit>", "Given <context>, when <action>, then <outcome>", "Task: do <capability> by <date> for <role>"], 1, "Who, what, why."),
    q(C, "What does INVEST stand for?", ["Important, New, Valuable, Easy, Simple, Timely", "Independent, Negotiable, Valuable, Estimable, Small, Testable", "Integrated, Necessary, Visible, Estimated, Scoped, Tracked", "Iterative, Narrow, Verified, Essential, Shippable, Tested"], 1, "Story quality."),
    q(C, "Acceptance criteria define?", ["Who will build the story", "When a story is done — testable conditions", "Which sprint the story belongs to", "The estimate for the story"], 1, "Done for this story."),
    q(C, "Which acceptance criterion is testable?", ["Search should feel fast for users", "95% of searches return within 2 seconds", "Search should be nice to use", "Search should work well for everyone"], 1, "Measurable."),
    q(C, "Given/When/Then is commonly used for?", ["Writing the story point estimates", "Writing acceptance criteria as scenarios", "Writing the budget lines for features", "Writing entries in the risk register"], 1, "BDD format."),
    q(C, "Definition of Done vs acceptance criteria?", ["They're the same thing", "DoD covers all stories; criteria are story-specific", "DoD is story-specific; criteria cover all stories", "Neither exists in Scrum"], 1, "Scope."),
    q(C, "Why include 'so that' in a story?", ["It's required syntax in Jira for every story", "It explains the value and helps prioritise and design", "It keeps each story shorter and easier to read", "It's needed so the team can estimate the story"], 1, "Why."),
    q(C, "A story is too big to finish in a sprint. Action?", ["Keep it as is and work overtime to finish it", "Split it into smaller, valuable slices", "Delete it from the backlog entirely", "Extend the sprint until it fits"], 1, "Small."),
    q(C, "'Negotiable' in INVEST means?", ["The price of the story can be renegotiated later", "Details are discussed and refined, not fixed", "The story is optional to deliver this sprint", "Anyone can change the story at any time"], 1, "Conversation."),
    q(C, "Who typically writes and owns user stories in Scrum?", ["The testers, and only the testers", "The product owner (with team input)", "The CEO, for every product line", "HR, as part of workforce planning"], 1, "Backlog owner."),
    q(D, "Restating a requirement back to the stakeholder helps?", ["Nothing beyond politeness", "Confirm shared understanding", "It delays the work", "It avoids documentation"], 1, "Validation."),
    q(D, "Two stakeholders' requirements conflict. First step?", ["Pick the option you personally prefer and move on", "Surface it, tie each to value, involve the decision-maker", "Ignore both requests until the stakeholders agree", "Build both versions and see which one users choose"], 1, "Resolve explicitly."),
    q(D, "What does MoSCoW stand for?", ["Most, Some, Could, Won't", "Must, Should, Could, Won't (this time)", "Major, Small, Critical, Weak", "Mandatory, Suggested, Considered, Waived"], 1, "Prioritisation."),
    q(D, "A glossary helps by?", ["Adding pages to the spec", "Everyone uses terms the same way", "Replacing the requirements", "Improving the estimates"], 1, "Shared vocabulary."),
    q(D, "Requirements validation activities include?", ["Coding and unit testing the features", "Reviews, walkthroughs, prototypes, sign-off", "Deploying the features to production", "Monitoring the system after release"], 1, "Confirm correctness."),
    q(D, "Traceability from goals to requirements to tests enables?", ["Nothing in particular for the team", "Assessing change impact and coverage", "Faster coding of each feature", "Fewer meetings with stakeholders"], 1, "Links."),
    q(D, "Concrete examples help clarify requirements because?", ["They're shorter to write down", "They expose edge cases and ambiguity", "The methodology requires them", "They make delivery faster"], 1, "Specification by example."),
    q(D, "Which prioritisation compares benefit against cost?", ["MoSCoW categories", "A value vs effort matrix", "Alphabetical ordering", "First in, first out"], 1, "2×2 grid."),
    q(D, "The Kano model classifies features as?", ["Cheap and expensive features", "Basic, performance and delight features", "Front-end and back-end features", "Old and new features"], 1, "Customer satisfaction."),
    q(D, "Who should sign off on requirements?", ["Anyone working on the project", "The accountable business stakeholder(s)", "Only the engineers who'll build it", "Nobody — sign-off is implied by funding"], 1, "Authority."),
    q(E, "What is gold-plating?", ["Encrypting the data", "Adding features nobody asked for", "Prioritising the backlog", "Testing the features"], 1, "Unrequested scope."),
    q(E, "'Add a dropdown' as a requirement is an example of?", ["An ideal, precise and testable requirement", "Solution-first thinking without the problem", "A non-functional requirement on usability", "A technical constraint on the solution"], 1, "Ask why."),
    q(E, "Legal discovers a data-retention requirement a week before launch. Root cause?", ["Just bad luck with the timing of the review", "Missing stakeholder identification", "Too much testing happening late in the project", "The team coding the features too quickly"], 1, "Identify all stakeholders."),
    q(E, "In Agile, are requirements fixed upfront?", ["Yes — they're fixed in a detailed spec before any work", "No — refined iteratively, but stories need clear criteria first", "They're never written down at all in Agile teams", "Only during the first sprint, then they're frozen"], 1, "Progressive elaboration."),
    q(E, "Definition of Ready ensures?", ["Stories have already been released to users", "Stories are clear enough to start (criteria, size, dependencies)", "All the bugs from the last sprint have been closed", "All of the code has been reviewed and merged"], 1, "Ready to work."),
    q(E, "Vague words like 'user-friendly' in requirements should be?", ["Kept, since everyone understands them", "Replaced with measurable criteria", "Capitalised for emphasis", "Removed with nothing in their place"], 1, "Testable."),
    q(E, "Skipping requirements reviews to save time usually?", ["Saves time overall", "Costs more later in rework", "Has no effect", "Improves quality"], 1, "Early defects are cheaper."),
    q(E, "A requirement has no clear owner. Risk?", ["None — the team can decide on the owner's behalf", "Nobody can clarify or approve changes", "Faster delivery, as there's no one to block it", "Better quality, as the team decides the details"], 1, "Accountability."),
    q(E, "Backlog refinement is used to?", ["Deploy finished code to production", "Clarify, split and estimate upcoming stories", "Review the team's salaries and grades", "Close out the sprint and demo the work"], 1, "Ongoing elaboration."),
    q(E, "A team builds exactly what was written but the user is unhappy. Likely cause?", ["Poorly written code that's full of defects", "The requirements captured the wrong need", "Too many tests that slowed the delivery down", "Delivering the feature far too quickly"], 1, "Validate needs."),
  ],
};
