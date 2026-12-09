import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "software-testing-fundamentals",
  "idPrefix": "sdlc.testing",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What is the point of testing?",
      "options": [
        "Making code longer",
        "Slowing releases",
        "Finding out whether software really works before users do",
        "Replacing requirements"
      ],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A form accepts a negative quantity. Which kind of test was missing?",
      "options": [
        "A boundary or negative test",
        "A load test",
        "A colour test",
        "A smoke test"
      ],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does a structured bug report get fixed faster than a vague one?",
      "options": [
        "It's longer",
        "It uses capitals",
        "It's emailed",
        "The developer can reproduce it without asking questions"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "What is quality assurance about?",
      "options": [
        "The process: preventing defects by building quality into how the team works",
        "Finding defects in the product only",
        "Writing marketing",
        "Deploying code"
      ],
      "correct": 0,
      "explanation": "QA."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "What is quality control about?",
      "options": [
        "The product: finding defects by checking the software",
        "Preventing defects through process",
        "Hiring testers",
        "Writing requirements"
      ],
      "correct": 0,
      "explanation": "QC."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Introducing code reviews for every change is an example of what?",
      "options": [
        "Quality assurance",
        "Quality control",
        "Neither",
        "Deployment"
      ],
      "correct": 0,
      "explanation": "Process."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Running test cases against a build is an example of what?",
      "options": [
        "Quality assurance",
        "Neither",
        "Quality control",
        "Discovery"
      ],
      "correct": 2,
      "explanation": "Checking."
    },
    {
      "section": "Manual and automated testing",
      "question": "What is manual testing good for?",
      "options": [
        "Exploration and usability",
        "Running thousands of checks quickly",
        "Regression on every commit",
        "Load testing"
      ],
      "correct": 0,
      "explanation": "Manual."
    },
    {
      "section": "Manual and automated testing",
      "question": "What is automated testing good for?",
      "options": [
        "Judging look and feel",
        "Exploratory testing",
        "Fast, repeatable checks such as regression",
        "Usability opinions"
      ],
      "correct": 2,
      "explanation": "Automated."
    },
    {
      "section": "Manual and automated testing",
      "question": "A team only tests manually and keeps reintroducing old bugs. What would help?",
      "options": [
        "More meetings",
        "Fewer tests",
        "Longer docs",
        "Automated regression tests"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Levels of testing",
      "question": "Which level tests individual functions?",
      "options": [
        "System testing",
        "Unit testing",
        "Acceptance testing",
        "Integration testing"
      ],
      "correct": 1,
      "explanation": "Unit."
    },
    {
      "section": "Levels of testing",
      "question": "Which level tests connected components?",
      "options": [
        "Unit testing",
        "Acceptance testing",
        "Integration testing",
        "Smoke testing"
      ],
      "correct": 2,
      "explanation": "Integration."
    },
    {
      "section": "Levels of testing",
      "question": "Which level tests the complete application?",
      "options": [
        "Unit testing",
        "Integration testing",
        "System testing",
        "Code review"
      ],
      "correct": 2,
      "explanation": "System."
    },
    {
      "section": "Levels of testing",
      "question": "Which level checks business and user expectations?",
      "options": [
        "Unit testing",
        "Integration testing",
        "Acceptance testing",
        "Linting"
      ],
      "correct": 2,
      "explanation": "Acceptance."
    },
    {
      "section": "Levels of testing",
      "question": "'Does the discount calculation work?' is which level?",
      "options": [
        "Unit",
        "System",
        "Acceptance",
        "Integration"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Levels of testing",
      "question": "'Does the order service talk to the payment service?' is which level?",
      "options": [
        "Unit",
        "Acceptance",
        "Integration",
        "Smoke"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Levels of testing",
      "question": "'Can the whole ordering workflow be completed?' is which level?",
      "options": [
        "Unit",
        "Integration",
        "Acceptance",
        "System"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "What is a positive test?",
      "options": [
        "A test with invalid inputs",
        "A test that always passes",
        "A test of the UI colour",
        "A test with valid inputs that expects success"
      ],
      "correct": 3,
      "explanation": "Positive."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "What is a negative test?",
      "options": [
        "A test that fails on purpose always",
        "A test with valid inputs",
        "A test with invalid inputs that expects a safe, clear failure",
        "A deleted test"
      ],
      "correct": 2,
      "explanation": "Negative."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "What are edge cases and boundary conditions?",
      "options": [
        "Tests in the middle of ranges",
        "Tests of fonts",
        "Random tests",
        "Tests at the limits, such as zero, the maximum and one more than the maximum"
      ],
      "correct": 3,
      "explanation": "Boundaries."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Quantity must be 1 to 10. Which values are boundary tests?",
      "options": [
        "0, 1, 10 and 11",
        "5 only",
        "3 and 7",
        "100 only"
      ],
      "correct": 0,
      "explanation": "Boundaries."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Entering letters in a phone number field is which kind of test?",
      "options": [
        "Negative",
        "Positive",
        "Load",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Invalid input."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Booking a valid appointment for next week is which kind of test?",
      "options": [
        "Negative",
        "Positive",
        "Boundary only",
        "Security"
      ],
      "correct": 1,
      "explanation": "Valid input."
    },
    {
      "section": "Expected versus actual results",
      "question": "When should the expected result be written?",
      "options": [
        "After seeing the result",
        "Never",
        "Only if it fails",
        "Before the test is run"
      ],
      "correct": 3,
      "explanation": "Expected first."
    },
    {
      "section": "Expected versus actual results",
      "question": "When does a test pass?",
      "options": [
        "When it runs without crashing",
        "When the tester likes it",
        "When the actual result matches the expected result",
        "Always"
      ],
      "correct": 2,
      "explanation": "Pass."
    },
    {
      "section": "Expected versus actual results",
      "question": "Actual result differs from expected. What could it be?",
      "options": [
        "Always a tester mistake",
        "A defect, or a sign the requirement is unclear",
        "Always fine",
        "A deployment"
      ],
      "correct": 1,
      "explanation": "Mismatch."
    },
    {
      "section": "Writing a defect report",
      "question": "What should a defect title be?",
      "options": [
        "Short and specific",
        "Long and vague",
        "All capitals",
        "Empty"
      ],
      "correct": 0,
      "explanation": "Title."
    },
    {
      "section": "Writing a defect report",
      "question": "Which item lets a developer recreate the bug?",
      "options": [
        "The tester's opinion",
        "The weather",
        "Steps to reproduce",
        "The project logo"
      ],
      "correct": 2,
      "explanation": "Steps."
    },
    {
      "section": "Writing a defect report",
      "question": "Which items should every defect report contain?",
      "options": [
        "Only a screenshot",
        "Title, steps, expected result, actual result, environment, evidence and severity",
        "Only 'it's broken'",
        "Only the tester's name"
      ],
      "correct": 1,
      "explanation": "Contents."
    },
    {
      "section": "Writing a defect report",
      "question": "Why include the environment and version?",
      "options": [
        "For decoration",
        "It's never relevant",
        "The bug may only happen in a specific environment or build",
        "To slow developers"
      ],
      "correct": 2,
      "explanation": "Context."
    },
    {
      "section": "Writing a defect report",
      "question": "Which is the best defect title?",
      "options": [
        "It's broken",
        "Bug!!!",
        "Problem with stuff",
        "Booking form accepts a negative quantity"
      ],
      "correct": 3,
      "explanation": "Specific."
    },
    {
      "section": "Writing a defect report",
      "question": "Screenshots and logs in a defect report are what?",
      "options": [
        "Severity",
        "Evidence",
        "Steps",
        "Expected result"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "section": "Writing a defect report",
      "question": "What does severity describe?",
      "options": [
        "When it will be fixed",
        "Who found it",
        "Its colour",
        "How much damage the defect does"
      ],
      "correct": 3,
      "explanation": "Severity."
    },
    {
      "section": "Practical: test and report",
      "question": "What do you produce in the testing practical?",
      "options": [
        "A structured bug report for each defect found",
        "A marketing plan",
        "A database",
        "A new feature"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Manual and automated testing",
      "question": "Which is faster at re-running 500 checks after every change?",
      "options": [
        "Manual testing",
        "Automated testing",
        "Both equal",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Speed."
    },
    {
      "section": "Levels of testing",
      "question": "Which level is usually written by developers alongside the code?",
      "options": [
        "Acceptance tests",
        "UAT",
        "Smoke tests only",
        "Unit tests"
      ],
      "correct": 3,
      "explanation": "Unit."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Why test one more than the maximum?",
      "options": [
        "It's random",
        "To slow the test",
        "To prove values just over the limit are rejected",
        "It's never needed"
      ],
      "correct": 2,
      "explanation": "Boundary."
    },
    {
      "section": "Expected versus actual results",
      "question": "Expected: 'Error: quantity must be at least 1'. Actual: the order is saved. Result?",
      "options": [
        "Pass",
        "Skip",
        "Not applicable",
        "Fail — a defect"
      ],
      "correct": 3,
      "explanation": "Mismatch."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Which one aims to prevent defects rather than find them?",
      "options": [
        "Quality assurance",
        "Quality control",
        "Neither",
        "Both equally"
      ],
      "correct": 0,
      "explanation": "Prevention."
    },
    {
      "section": "Writing a defect report",
      "question": "Which detail helps decide how urgently to fix a defect?",
      "options": [
        "The tester's name",
        "The font used",
        "The report's length",
        "Severity"
      ],
      "correct": 3,
      "explanation": "Severity."
    },
    {
      "section": "Levels of testing",
      "question": "Name the four levels of testing in the lesson.",
      "options": [
        "Smoke, load, chaos, soak",
        "Unit, integration, system and acceptance",
        "Alpha, beta, gamma, delta",
        "Manual, automated, mixed, none"
      ],
      "correct": 1,
      "explanation": "Four levels."
    },
    {
      "section": "Manual and automated testing",
      "question": "Which type of testing best judges whether a screen is confusing?",
      "options": [
        "Automated unit tests",
        "Load tests",
        "Compilers",
        "Manual testing"
      ],
      "correct": 3,
      "explanation": "Usability."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "A test enters exactly the maximum allowed value. Which kind?",
      "options": [
        "Boundary",
        "Negative",
        "Load",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Edge."
    },
    {
      "section": "Writing a defect report",
      "question": "Steps to reproduce should be what?",
      "options": [
        "Clear, numbered and complete",
        "Vague",
        "Missing",
        "Written as a story"
      ],
      "correct": 0,
      "explanation": "Clarity."
    },
    {
      "section": "Expected versus actual results",
      "question": "Can a test with no stated expected result pass meaningfully?",
      "options": [
        "Yes, always",
        "Only if it doesn't crash",
        "No",
        "Only manual tests"
      ],
      "correct": 2,
      "explanation": "Expected needed."
    },
    {
      "section": "Levels of testing",
      "question": "Which level is closest to how real users judge the software?",
      "options": [
        "Unit testing",
        "Integration testing",
        "Acceptance testing",
        "Linting"
      ],
      "correct": 2,
      "explanation": "Users."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Agreeing coding standards across the team is QA or QC?",
      "options": [
        "QA",
        "QC",
        "Neither",
        "UAT"
      ],
      "correct": 0,
      "explanation": "Process."
    },
    {
      "section": "Practical: test and report",
      "question": "What format do you use for each report in the practical?",
      "options": [
        "The structured defect report format from the lesson",
        "Free text",
        "A tweet",
        "A voice note"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Leaving a required field empty is which kind of test?",
      "options": [
        "Positive",
        "Load",
        "Performance",
        "Negative"
      ],
      "correct": 3,
      "explanation": "Invalid."
    },
    {
      "section": "Writing a defect report",
      "question": "Which defect report is reproducible?",
      "options": [
        "'Login is weird sometimes'",
        "One with exact steps, test data and environment",
        "'Fix it'",
        "'Broken'"
      ],
      "correct": 1,
      "explanation": "Reproducible."
    }
  ]
};
